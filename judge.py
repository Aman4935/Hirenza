"""Remote execution for fixed, versioned programming exercises. Never run submissions here."""

import json
import math
import httpx
from fastapi import HTTPException

COMPILERS = {
    "Python": "python312",
    "JavaScript": "v8113",
    "Java": "java2102",
    "C++": "g132",
}
TRACKS = {
    "Software Engineer": ("repeat", "merge"),
    "Machine Learning Engineer": ("precision", "mse"),
    "Frontend Developer": ("clicks", "streak"),
}
# Three examples followed by two grading-only cases. Arguments are integer arrays.
TASKS = {
    "repeat": (
        "Return the first value encountered twice while scanning nonnegative IDs left to right. Return -1 if none repeat.",
        ["ids"],
        "int",
        [
            ([[7, 2, 7, 2]], 7),
            ([[4, 5, 6]], -1),
            ([[]], -1),
            ([[0, 0]], 0),
            ([[1, 2, 3, 2, 1]], 2),
        ],
    ),
    "merge": (
        "Merge unsorted closed intervals, including touching ranges. Return the merged intervals sorted by start.",
        ["intervals"],
        "matrix",
        [
            ([[[5, 8], [1, 3], [3, 6]]], [[1, 8]]),
            ([[[1, 5], [2, 3], [8, 9]]], [[1, 5], [8, 9]]),
            ([[]], []),
            ([[[-1, 2], [4, 4], [-3, 0]]], [[-3, 2], [4, 4]]),
            ([[[2, 2], [2, 2]]], [[2, 2]]),
        ],
    ),
    "precision": (
        "For equal-length binary arrays, return the fraction of predicted positives that are truly positive. Return 0 if there are no predicted positives.",
        ["actual", "predicted"],
        "double",
        [
            ([[1, 0, 1], [1, 1, 0]], 0.5),
            ([[0, 1], [0, 0]], 0),
            ([[], []], 0),
            ([[1, 1, 0], [1, 1, 1]], 2 / 3),
            ([[1, 0], [1, 0]], 1),
        ],
    ),
    "mse": (
        "Return the mean squared error of two integer arrays. Return -1 for empty arrays or unequal lengths.",
        ["actual", "predicted"],
        "double",
        [
            ([[2, 4], [1, 6]], 2.5),
            ([[], []], -1),
            ([[3], [1, 2]], -1),
            ([[-2, 1, 3], [0, 1, 2]], 5 / 3),
            ([[3, 2], [3, 2]], 0),
        ],
    ),
    "clicks": (
        "Count accepted clicks in a sorted array of millisecond timestamps. Accept the first click and each click at least 300 ms after the last accepted click.",
        ["times"],
        "int",
        [
            ([[0, 200, 300, 450, 600]], 3),
            ([[]], 0),
            ([[40, 40, 41]], 1),
            ([[200, 499, 500, 799]], 2),
            ([[100, 400, 700, 1000]], 4),
        ],
    ),
    "streak": (
        "A page load is fast if it takes at most 200 ms. Return the longest consecutive streak of fast loads, or 0 if there are none.",
        ["durations"],
        "int",
        [
            ([[110, 201, 100, 200, 190]], 3),
            ([[400, 320]], 0),
            ([[]], 0),
            ([[200, 0, 200]], 3),
            ([[1, 2, 250, 5]], 2),
        ],
    ),
}


def challenge(role, number):
    key = TRACKS[role][number]
    prompt, names, result, tests = TASKS[key]
    args = ", ".join(names)
    cpp = "vector<vector<int>>" if result == "matrix" else "vector<int>"
    java = "int[][]" if result == "matrix" else "int[]"
    signatures = {
        "Python": f"def solve({args}):",
        "JavaScript": f"function solve({args})",
        "Java": f"static {java if result == 'matrix' else result} solve("
        + ", ".join(f"{java} {n}" for n in names)
        + ")",
        "C++": f"{cpp if result == 'matrix' else result} solve("
        + ", ".join(f"{cpp} {n}" for n in names)
        + ")",
    }
    return dict(
        prompt=prompt,
        code=True,
        task=key,
        signatures=signatures,
        examples=tests[:3],
        tip="Check boundary cases and return the result from solve. Consider time and space complexity.",
    )


def harness(language, source, tests, matrix):
    """Only inputs go into the driver. Never embed expected outputs."""
    inputs = [args for args, _ in tests]
    if language == "Python":
        return (
            source
            + "\nimport json as _json\nfor _i,_args in enumerate("
            + json.dumps(inputs)
            + """):
    try:
        print("HIR", _i, _json.dumps(solve(*_args), allow_nan=False))
    except Exception as exc:
        print("HIR", _i, "ERROR", str(exc)[:160])
"""
        )
    if language == "JavaScript":
        return (
            source
            + "\n;"
            + json.dumps(inputs)
            + """.forEach((args,i)=>{
            try { print('HIR '+i+' '+JSON.stringify(solve(...args))); }
            catch(e){print('HIR '+i+' ERROR '+String(e).slice(0,160));}
        });"""
        )
    calls = []
    for i, args in enumerate(inputs):
        values = [json.dumps(a).replace("[", "{").replace("]", "}") for a in args]
        if language == "Java":
            prefix = "new int[][]" if matrix else "new int[]"
            call = "solve(" + ",".join(prefix + v for v in values) + ")"
            if matrix:
                call = "Arrays.deepToString(" + call + ")"
            calls.append(
                f'try {{System.out.println("HIR {i} "+{call});}} catch(Exception e){{System.out.println("HIR {i} ERROR "+e);}}'
            )
        else:
            calls.append(
                "try {auto value=solve("
                + ",".join(values)
                + '); cout<<"HIR '
                + str(i)
                + ' "; emit(value); cout<<endl;} catch(...) {cout<<"HIR '
                + str(i)
                + ' ERROR exception"<<endl;}'
            )
    if language == "Java":
        return (
            "import java.util.*;\nclass Main {\n"
            + source
            + "\npublic static void main(String[] args){\n"
            + "\n".join(calls)
            + "\n}}"
        )
    return (
        """#include <bits/stdc++.h>
using namespace std;
template<class T> void emit(T x){cout<<setprecision(15)<<x;}
template<class T> void emit(const vector<T>& xs){
 cout<<"["; bool first=true;
 for(const auto& x:xs){if(!first)cout<<","; first=false; emit(x);} cout<<"]";
}
"""
        + source
        + "\nint main(){\n"
        + "\n".join(calls)
        + "\n}"
    )


def execute(language, program):
    compiler = COMPILERS[language]
    try:
        r = httpx.post(
            "https://godbolt.org/api/compiler/" + compiler + "/compile",
            headers={
                "Accept": "application/json",
                "User-Agent": "Hirenza/1 (github.com/Aman4935/Hirenza)",
            },
            json={
                "source": program,
                "options": {
                    "filters": {"execute": True},
                    "compilerOptions": {"executorRequest": True},
                },
            },
            timeout=22,
        )
        r.raise_for_status()
        payload = r.json()
        if not isinstance(payload, dict) or "code" not in payload:
            raise ValueError()
        return payload
    except (httpx.HTTPError, ValueError):
        raise HTTPException(
            503,
            "Runner unavailable. Your answer has not been submitted. Retry in a moment.",
        ) from None


def matches(value, expected):
    if isinstance(expected, list):
        return (
            isinstance(value, list)
            and len(value) == len(expected)
            and all(matches(v, e) for v, e in zip(value, expected))
        )
    return (
        type(value) in (float, int)
        and abs(value) < 1e12
        and math.isclose(value, expected, rel_tol=1e-6, abs_tol=1e-6)
    )


def grade(task, language, source, final):
    _, _, kind, tests = TASKS[task]
    if not final:
        tests = tests[:3]
    payload = execute(language, harness(language, source, tests, kind == "matrix"))
    build = payload.get("buildResult") or {}
    error = ""
    if payload.get("timedOut") or build.get("timedOut"):
        error = "Time limit exceeded."
    elif (
        payload["code"] != 0
        or build.get("code", 0) != 0
        or not payload.get("didExecute")
    ):
        lines = build.get("stderr", []) + payload.get("stderr", [])
        error = (
            "\n".join(str(line.get("text", "")) for line in lines[:8])[:700]
            or "Compilation or execution failed."
        )
    outputs = {}
    for line in payload.get("stdout", []):
        fields = line.get("text", "").split(" ", 2)
        if len(fields) == 3 and fields[0] == "HIR":
            key = fields[1]
            outputs[key] = fields[2] if key not in outputs else "ERROR Duplicate output"
    rows = []
    for i, (args, expected) in enumerate(tests):
        raw = outputs.get(str(i), "")
        passed = False
        if not error and len(raw) <= 4096:
            try:
                passed = matches(json.loads(raw), expected)
            except (RecursionError, ValueError):
                pass
        rows.append(
            dict(
                args=args,
                expected=expected,
                actual=raw[:200] or "No result",
                passed=passed,
            )
        )
    count = sum(row["passed"] for row in rows)
    return dict(
        language=language,
        passed=count,
        total=len(rows),
        cases=rows,
        error=error,
        points=4 * count,
    )
