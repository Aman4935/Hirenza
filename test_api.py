import json
import os
import tempfile
import unittest
from pathlib import Path

from unittest.mock import patch
from uuid import uuid4

tmp = tempfile.TemporaryDirectory()
os.environ["DATABASE_URL"] = os.getenv("TEST_DB", f"sqlite:///{tmp.name}/test.sqlite")
os.environ["SECURE_COOKIE"] = "0"
os.environ.pop("AI_API_KEY", None)
os.environ.pop("GROQ_API_KEY", None)
os.environ.pop("INVITE_CODE", None)
import httpx
from fastapi.testclient import TestClient
from main import app
import coach

role = "Software Engineer"


class Flow(unittest.TestCase):
    def test_standard_narration(self):
        clips = json.loads(
            (Path(__file__).parent / "public/assets/voices.json").read_text(
                encoding="utf8"
            )
        )
        from main import GREETING
        self.assertIn(GREETING, clips)
        for role in coach.BANK:
            for level in ("Junior", "Mid-level", "Senior"):
                for question in coach.plan(role, "", False, level):
                    self.assertTrue(clips[question["prompt"]])

    def test_practice(self):
        path = "/api/interviews/" + self.start().json()["id"]
        retry = path + "/practice"
        camera = {"camera_active": True}
        self.assertEqual(self.c.post(retry, json=camera).status_code, 422)
        with patch("main.expired", return_value=True):
            original = self.c.post(path + "/expire").json()
        for invalid in [{}, {"camera_active": False}, {**camera, "index": 17}]:
            self.assertEqual(self.c.post(retry, json=invalid).status_code, 422)
        drill = self.c.post(retry, json=camera).json()
        self.assertEqual(drill["total"], 3)
        self.assertEqual([b["points"] for b in drill["baseline"]], [0] * 3)
        self.assertAlmostEqual(drill["deadline"] - drill["server_time"], 360, delta=3)
        with patch("coach.followup") as follow:
            for i in range(3):
                result = self.c.post(
                    "/api/interviews/" + drill["id"] + "/answers",
                    json={
                        **camera,
                        "index": i,
                        "answer": "I tested the cache because it reduced latency by 25%.",
                    },
                ).json()
            follow.assert_not_called()
        self.assertGreater(result["report"]["points"], 0)
        code = self.c.post(retry, json={**camera, "index": 4}).json()
        self.assertAlmostEqual(code["deadline"] - code["server_time"], 450, delta=3)
        r = self.c.post(
            "/api/interviews/" + code["id"] + "/answers",
            json={**camera, "index": 0, "answer": "Skipped", "skip": True},
        ).json()
        self.assertEqual(r["report"]["points"], 0)
        self.assertEqual(self.c.get(path).json()["report"], original["report"])
        self.c.post("/api/register", json={**self.user, "name": uuid4().hex})
        self.assertEqual(self.c.post(retry, json=camera).status_code, 404)

    def setUp(self):
        self.c = TestClient(app, headers={"X-Hirenza": "1"})
        self.c.__enter__()
        self.addCleanup(self.c.__exit__, None, None, None)
        self.user = {"name": uuid4().hex, "password": uuid4().hex}
        self.assertEqual(self.c.post("/api/register", json=self.user).status_code, 200)

    def start(self, opening=False, **options):
        text = options.setdefault("resume", "Built a Python service with Redis")
        upload = self.c.post("/api/resume", files={"file": ("cv.txt", text.encode())})
        if upload.status_code != 200:
            return upload
        options["upload_id"] = upload.json()["upload_id"]
        result = self.c.post(
            "/api/interviews", json={"role": role, "camera_active": True, **options}
        )
        if opening or result.status_code != 201:
            return result
        return self.c.post("/api/interviews/"+result.json()["id"]+"/answers",
                           json={"camera_active": True, "index": -1, "answer":"I enjoy building apps."})

    def test_three_warnings_across_categories(self):
        for kinds in [("phone",)*3, ("multiple",)*3, ("missing",)*3,
                      ("clipboard","menu","drag"), ("phone","missing","multiple")]:
            path = "/api/interviews/" + self.start(opening=True).json()["id"]
            for n,kind in enumerate(kinds,1):
                event = {"event_id":uuid4().hex,"kind":kind}
                self.assertEqual(self.c.post(path+"/warning",json=event).json(),
                                 {"count":n,"closed":n==3})
            saved=self.c.get(path).json()
            self.assertTrue(saved["report"]["terminated"])
            self.assertEqual([e["kind"] for e in saved["tab_exits"]],list(kinds))

    def test_tab_exit_lock(self):
        path = "/api/interviews/" + self.start(opening=True).json()["id"]
        event = {"event_id": uuid4().hex}
        for _ in range(2):
            self.assertEqual(self.c.post(path+"/tab-exit", json=event).json(),
                             {"count": 1, "closed": False})
        body = dict(camera_active=True, index=-1, answer="I built a Python project.")
        self.assertEqual(self.c.post(path+"/answers", json=body).status_code, 200)
        self.assertEqual(len(self.c.get(path).json()["tab_exits"]), 1)
        self.assertEqual(self.c.post(path+"/warning",json={"event_id":uuid4().hex, "kind":"invalid"}).status_code,422)
        for index, kind in enumerate(["phone","away"],2):
            notice = {"event_id":uuid4().hex, "kind":kind}
            for _ in range(2):
                self.assertEqual(self.c.post(path+"/warning",json=notice).json(),{"closed":index==3,"count":index})
        self.assertEqual([e["kind"] for e in self.c.get(path).json()["tab_exits"]], ["tab","phone","away"])
        data = self.c.get(path).json()
        self.assertTrue(data["report"]["terminated"])
        self.assertEqual(data["questions"], [])
        self.assertEqual(self.c.post(path+"/answers", json={**body,"index":0}).status_code, 409)
        self.assertEqual(self.c.post(path+"/speech", json={"index":0}).status_code, 409)

    def test_unscored_introduction(self):
        data = self.start(opening=True).json()
        path = "/api/interviews/" + data["id"]
        self.assertIn("Saimaira", data["introduction"])
        self.assertEqual(data["questions"], [])
        self.assertEqual(self.c.get(path).json()["introduction"], data["introduction"])
        body = dict(camera_active=True, index=-1, answer="I built a Python project. My name is SampleName.")
        for index, answer, status in [(0,"skip",409),(-1," ",422)]:
            self.assertEqual(self.c.post(path+"/answers",json={**body,"index":index,"answer":answer}).status_code,status)
        response = self.c.post(path+"/answers",json=body).json()
        self.assertNotIn("introduction", response)
        self.assertNotIn("SampleName", str(response))
        self.assertIn("Python", response["welcome"])
        self.assertEqual(response["answers"], [])
        self.assertEqual(response["total"],10)
        self.assertEqual(len(response["questions"]),1)
        self.assertEqual(self.c.post(path+"/answers",json=body).status_code,409)
        self.assertNotIn("introduction",self.c.get(path).json())

    def test_expire_during_welcome(self):
        data = self.start(opening=True).json()
        with patch("main.expired",return_value=True):
            result = self.c.post("/api/interviews/"+data["id"]+"/expire", json={}).json()
        self.assertEqual(result["report"]["points"],0)
        self.assertEqual(len(result["report"]["reviews"]),10)
        self.assertNotIn("introduction",result)


    def test_required_upload(self):
        path = "/api/interviews"
        data = dict(role=role, camera_active=True, resume="Built a Python app")
        self.assertEqual(self.c.post(path,json=data).status_code,422)
        receipt = self.c.post("/api/resume",files={"file":("cv.txt",b"Built a Python app")}).json()["upload_id"]
        data["upload_id"] = receipt
        self.assertEqual(self.c.post(path,json={**data,"resume":" "}).status_code,422)
        self.assertEqual(self.c.post(path,json=data).status_code,201)
        self.assertEqual(self.c.post(path,json=data).status_code,422)
        data["upload_id"] = self.c.post("/api/resume",files={"file":("cv.txt",b"Built a Python app")}).json()["upload_id"]
        self.c.post("/api/register",json={**self.user,"name":uuid4().hex})
        self.assertEqual(self.c.post(path,json=data).status_code,422)

    def test_auth(self):
        self.assertEqual(
            self.c.post("/api/logout", headers={"X-Hirenza": "0"}).status_code, 403
        )
        self.c.post("/api/logout")
        self.assertEqual(self.start().status_code, 401)
        self.assertEqual(self.c.post("/api/login", json=self.user).status_code, 200)
        self.assertEqual(self.start(role="unknown").status_code, 422)
        self.assertEqual(self.start(ai=True).status_code, 503)

    def test_ownership(self):
        url = "/api/interviews/" + self.start().json()["id"]
        self.c.post("/api/register", json={**self.user, "name": uuid4().hex})
        self.assertEqual(self.c.get(url).status_code, 404)
        self.assertEqual(self.c.delete(url).status_code, 404)
        self.assertEqual(self.c.get("/api/dashboard").json()["history"], [])

    def test_clock_and_camera(self):
        self.assertEqual(self.start(camera_active=False).status_code, 422)
        data = self.start().json()
        self.assertAlmostEqual(data["deadline"] - data["server_time"], 60*data["duration_minutes"], delta=3)
        self.assertIn(data["extra_minutes"],range(3))
        path = "/api/interviews/" + data["id"]
        answer = {"index": 0, "answer": "A test"}
        self.assertEqual(self.c.post(path + "/answers", json=answer).status_code, 422)
        self.assertEqual(self.c.post(path + "/expire").json()["report"], None)
        self.assertEqual(self.c.get(path).json()["deadline"], data["deadline"])
        with patch("main.expired", return_value=True):
            result = self.c.post(
                path + "/answers", json={**answer, "camera_active": True}
            ).json()
        self.assertTrue(result["timed_out"])
        self.assertEqual(result["answers"], [])
        self.assertEqual(result["report"]["points"], 0)
        self.assertEqual(len(result["report"]["reviews"]), 10)

    def test_partial_expiry(self):
        path = "/api/interviews/" + self.start().json()["id"]
        self.c.post(
            path + "/answers",
            json={
                "index": 0,
                "answer": "I tested duplicate IDs because of collisions",
                "camera_active": True,
            },
        ).raise_for_status()
        with patch("main.expired", return_value=True):
            data = self.c.post(path + "/expire").json()
        report = data["report"]
        self.assertEqual(report["answered"], 1)
        self.assertEqual(len(report["reviews"]), 10)
        self.assertGreater(report["points"], 0)
        self.assertTrue(all(r["points"] == 0 for r in report["reviews"][1:]))
        self.assertEqual(self.c.get(path).json()["report"], report)

    def test_tracks(self):
        short = "Built a Python project with Redis."
        medium = short + " Implemented a React dashboard."
        long = medium + " Deployed Docker containers on AWS. Improved testing with Pytest."
        self.assertEqual(coach.question_count((short + "\n") * 15), 10)
        for track in coach.BANK:
            for resume, total in [(short,10), (medium,12), (long,14)]:
                questions = coach.plan(track,resume,False)
                self.assertEqual(len(questions),total)
                self.assertEqual([i+1 for i,q in enumerate(questions) if q.get("code")],
                                 [total//2,total])
                self.assertEqual(len({q["task"] for q in questions if q.get("task")}),2)
                self.assertTrue(all(q["minutes"] > 0 and q["difficulty"] for q in questions))

    def test_difficulty_budget(self):
        with patch("main.secrets.randbelow",return_value=0):
            easy = self.start(level="Junior").json()
            hard = self.start(level="Senior").json()
        self.assertGreater(hard["duration_minutes"],easy["duration_minutes"])
        with patch("main.secrets.randbelow",return_value=2):
            extra = self.start(level="Junior").json()
        self.assertEqual(extra["duration_minutes"],easy["duration_minutes"]+2)
        path = "/api/interviews/" + extra["id"]
        with patch("main.expired",return_value=True):
            final = self.c.post(path + "/expire").json()
        self.assertEqual(final["duration_minutes"],3+sum(q["minutes"] for q in final["questions"]))
        self.assertEqual(extra["deadline"],final["deadline"])

    @patch("judge.execute")
    def test_guided(self, execute):
        execute.return_value = {
            "code": 0,
            "didExecute": True,
            "stdout": [
                {"text": f"HIR {i} {v}"} for i, v in enumerate([7, -1, -1, 0, 2])
            ],
        }
        data = self.start(resume="My project").json()
        self.assertIn("My project", data["questions"][0]["prompt"])
        self.assertNotIn("tip", data["questions"][0])
        url = "/api/interviews/" + data["id"]

        def answer(i, text):
            return self.c.post(
                url + "/answers",
                json={
                    "camera_active": True,
                    "answer": text,
                    "index": i,
                    "runner_consent": True,
                    "language": "Python",
                },
            )

        self.assertEqual(answer(0, " ").status_code, 422)
        for i in range(10):
            if i in (4,9):
                self.assertEqual(self.c.post(url + "/answers", json=dict(camera_active=True, index=i, answer="Skipped", skip=True)).status_code,422)
            if i == 4:
                body = dict(
                    camera_active=True, index=i, answer="example", language="Python"
                )
                self.assertEqual(self.c.post(url + "/run", json=body).status_code, 422)
                response = self.c.post(
                    url + "/run", json={**body, "runner_consent": True}
                ).json()
                self.assertEqual(response["passed"], 3)
                self.assertEqual(len(response["cases"]), 3)
                self.assertEqual(len(self.c.get(url).json()["answers"]), 4)
            self.assertEqual(answer(i, "My example").status_code, 200)
            self.assertEqual(answer(i, "duplicate").status_code, 409)
        report = self.c.get(url).json()["report"]
        self.assertEqual(execute.call_count, 3)
        self.assertEqual(report["reviews"][4]["points"], 20)
        self.assertEqual(report["reviews"][9]["points"], 0)
        self.assertEqual(report["words"], 20)
        self.assertEqual(len(report["reviews"]), 10)
        self.assertEqual(
            report["points"],
            round(sum(r["points"] for r in report["reviews"]) * 100 / 200, 2),
        )
        self.assertEqual(self.c.delete(url).status_code, 204)

    @patch.dict(os.environ, AI_API_KEY="test")
    @patch("coach.httpx.post")
    @patch("judge.execute",return_value={"code":0,"didExecute":True,"stdout":[]})
    def test_ai(self, execute, post):
        def result(obj):
            return httpx.Response(
                200,
                request=httpx.Request("POST", "https://example.org"),
                json={"choices": [{"message": {"content": json.dumps(obj)}}]},
            )

        post.return_value = result({})
        self.assertEqual(self.start(ai=True).status_code, 502)
        post.return_value = result({k: {"prompt":"Why?", "tip":"Explain."} for k in ("project","technical","teamwork","coding")})
        url = "/api/interviews/" + self.start(ai=True).json()["id"]
        for i in range(10):
            if i == 9:
                post.side_effect = [
                    result(
                        dict(
                            technical=7,
                            clarity=8,
                            evidence=9,
                            strength="Clear",
                            improvement="Test",
                            practice="Repeat",
                            **{
                                f"q{j + 1}": dict(
                                    points=13, feedback=f"Reason {j}", next_step="Test"
                                )
                                for j in reversed(range(start, min(start + 6, 10)))
                            },
                        )
                    )
                    for start in (0, 6)
                ]
            response = self.c.post(
                url + "/answers",
                json={
                    "camera_active": True,
                    "index": i,
                    "answer": "example",
                    "language":"Python", "runner_consent":True,
                },
            )
        report = response.json()["report"]
        self.assertEqual(report["reviews"][8]["feedback"], "Reason 8")
        self.assertEqual(report["technical"], 7)
        self.assertEqual((report["points"], report["rating"]), (52, 2.6))
        self.assertEqual(len(report["reviews"]), 10)

    def test_login_limit_and_session(self):
        self.c.post("/api/logout")
        response = self.c.post("/api/login", json={**self.user, "remember": True})
        self.assertIn("Max-Age=604800", response.headers["set-cookie"])
        self.c.post("/api/logout")
        for _ in range(8):
            self.assertEqual(
                self.c.post(
                    "/api/login", json={**self.user, "password": "incorrect-password"}
                ).status_code,
                401,
            )
        self.assertEqual(self.c.post("/api/login", json=self.user).status_code, 429)

    def test_judge(self):
        import judge

        with patch(
            "judge.execute",
            return_value={
                "code": 0,
                "didExecute": True,
                "stdout": [{"text": "HIR 0 7"}, {"text": "HIR 1 false"}],
            },
        ):
            self.assertEqual(
                judge.grade("repeat", "Python", "example", True)["points"], 4
            )
        with patch(
            "judge.execute",
            return_value={"code": 1, "stderr": [{"text": "Syntax error"}]},
        ):
            result = judge.grade("repeat", "Python", "bad", True)
            self.assertEqual(result["error"], "Syntax error")
            self.assertEqual(result["points"], 0)
        for key, (_, _, kind, tests) in judge.TASKS.items():
            self.assertEqual(len(tests), 5)
            for lang in judge.COMPILERS:
                self.assertIn("solve", judge.harness(lang, "", tests, kind == "matrix"))

    def test_resume_files(self):
        from io import BytesIO
        from zipfile import ZipFile

        archive = BytesIO()
        with ZipFile(archive, "w") as z:
            z.writestr(
                "word/document.xml", "<document><p><t>Built Redis</t></p></document>"
            )

        def upload(name, content):
            return self.c.post("/api/resume", files={"file": (name, content)})

        self.assertEqual(
            upload("cv.docx", archive.getvalue()).json()["text"], "Built Redis"
        )
        self.assertTrue(upload("cv.txt", b"X" * 6001).json()["truncated"])
        self.assertEqual(upload("cv.docx", b"invalid").status_code, 422)
        self.assertEqual(upload("cv.txt", b"X" * 2000001).status_code, 413)
        self.assertEqual(upload("cv.exe", b"invalid").status_code, 422)

    @patch("coach.generate")
    def test_resume_ai(self, generate):
        generate.return_value = {
            k: dict(prompt="Redis " + k, tip="Explain")
            for k in ("project", "technical", "coding", "teamwork")
        }
        data = self.start(ai=True, resume="Built Redis").json()
        self.assertEqual(generate.call_args.args[2]["resume"], "Built Redis")
        self.assertEqual(data["questions"], [dict(prompt="Redis project",difficulty="Medium",minutes=2)])
        self.assertNotIn("resume", data)

    def test_checklist(self):
        from coach import guided_review

        question = dict(prompt="Describe caching", tip="Explain")
        self.assertEqual(guided_review(question, "No idea")["points"], 0)
        self.assertEqual(
            guided_review(question, "I used caching because it reduced latency by 50%")[
                "points"
            ],
            20,
        )

    @patch.dict(os.environ, INVITE_CODE="private")
    def test_invite_and_invalid_pdf(self):
        self.assertEqual(self.c.post("/api/register", json=self.user).status_code, 403)
        self.assertEqual(
            self.c.post("/api/resume", files={"file": ("empty.pdf", b"")}).status_code,
            422,
        )

    @patch.dict(os.environ, GROQ_API_KEY="gsk_dummy", AI_MODEL="gpt-4o-mini", AI_URL="")
    @patch("coach.httpx.post")
    def test_groq(self, post):
        self.assertTrue(self.c.get("/api/dashboard").json()["ai"])
        post.return_value = httpx.Response(
            429, request=httpx.Request("POST", "https://example.org")
        )
        self.assertEqual(self.start(ai=True).status_code, 429)
        self.assertEqual(
            post.call_args.args[0], "https://api.groq.com/openai/v1/chat/completions"
        )
        self.assertEqual(post.call_args.kwargs["json"]["model"], "openai/gpt-oss-120b")
        self.assertEqual(self.c.get("/api/dashboard").json()["history"], [])

    def test_guided_drill_excludes_code(self):
        from coach import assess

        report = assess(
            dict(
                ai=False,
                answers=["Two words", "code"],
                questions=[dict(tip="Expand."), dict(code=True, tip="Code.")],
            )
        )
        self.assertIn("question 1,", report["practice"])
        self.assertIn("Expand.", report["practice"])

    def test_account_lifecycle(self):
        pwd = self.user["password"]

        def manage(action, password=pwd, **kw):
            return self.c.post(
                "/api/account", json=dict(action=action, password=password, **kw)
            )

        self.assertEqual(manage("delete", "incorrect-password").status_code, 403)
        code = manage("recovery").json()["code"]
        self.assertEqual(manage("revoke").status_code, 200)
        payload = dict(name=self.user["name"], password=uuid4().hex, code=code)
        self.assertEqual(self.c.post("/api/recover", json=payload).status_code, 200)
        self.assertEqual(self.c.get("/api/dashboard").status_code, 401)
        self.assertEqual(self.c.post("/api/recover", json=payload).status_code, 400)
        self.assertEqual(self.c.post("/api/login", json=self.user).status_code, 401)
        self.c.post("/api/login", json=payload)
        self.assertEqual(
            manage("change", payload["password"], replacement=pwd).status_code, 200
        )
        self.c.post("/api/login", json=self.user)
        self.assertEqual(manage("delete").status_code, 200)
        self.assertEqual(self.c.post("/api/login", json=self.user).status_code, 401)

    @patch.dict(os.environ, GROQ_API_KEY="gsk_dummy")
    @patch("speech.httpx.post")
    def test_voice(self, post):
        import speech

        prompt = "Why do you choose this design? " * 18
        pieces = speech.chunks(prompt)
        self.assertTrue(all(0 < len(x) <= 190 for x in pieces))
        self.assertEqual(" ".join(pieces), prompt.strip())
        url = "/api/interviews/" + self.start().json()["id"]
        self.assertEqual(
            self.c.post(url + "/speech", json={"index": 1}).status_code, 409
        )
        self.assertEqual(
            self.c.post(
                url + "/speech", json={"index": 0, "voice": "unknown"}
            ).status_code,
            422,
        )
        self.assertEqual(
            self.c.post(
                url + "/transcript?index=0", files={"file": ("x", b"junk")}
            ).status_code,
            422,
        )
        post.assert_not_called()
        post.return_value = httpx.Response(200, content=b"RIFF-test")
        r = self.c.post(url + "/speech", json={"index": 0})
        self.assertEqual(r.content, b"RIFF-test")
        parts = [post.call_args.kwargs["json"]["input"]]
        for part in range(1, int(r.headers["x-parts"])):
            self.c.post(url + "/speech", json={"index": 0, "part": part}).raise_for_status()
            parts.append(post.call_args.kwargs["json"]["input"])
        speech_text = " ".join(parts)
        self.assertTrue(speech_text.startswith("Thanks for introducing yourself"))
        self.assertIn("Built a Python service with Redis", speech_text)
        post.return_value = httpx.Response(200, json={"text": "A set."})
        r = self.c.post(
            url + "/transcript?index=0", files={"file": ("a.wav", b"RIFF0000WAVE")}
        )
        self.assertEqual(r.json(), {"text": "A set."})
        self.assertEqual(self.c.get(url).json()["answers"], [])
        post.return_value = httpx.Response(429)
        self.assertEqual(
            self.c.post(url + "/speech", json={"index": 0}).status_code, 429
        )
        self.c.post("/api/register", json={**self.user, "name": uuid4().hex})
        self.assertEqual(
            self.c.post(url + "/speech", json={"index": 0}).status_code, 404
        )
