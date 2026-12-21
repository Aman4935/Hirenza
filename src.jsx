import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import Guide from "./Guide";

async function api(path, body, method) {
  const upload = body instanceof FormData;
  const r = await fetch("/api/" + path, {
    method: method || (body ? "POST" : "GET"),
    headers: {
      "X-Hirenza": "1",
      ...(upload ? {} : { "Content-Type": "application/json" }),
    },
    body: upload ? body : JSON.stringify(body),
  });
  if (r.status === 204) return;
  const data = await r.json();
  if (!r.ok) throw Object.assign(new Error(data.detail), { status: r.status });
  return data;
}
function App() {
  const [user, setUser] = useState(),
    [session, setSession] = useState(null);
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function run(action) {
    if (busy) return;
    setError("");
    setBusy(true);
    try {
      await action();
    } catch (e) {
      if (e.status === 401) setUser(null);
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function home() {
    const data = await api("dashboard");
    setUser(data);
    setSession(null);
  }
  useEffect(() => {
    home().catch((e) => {
      setUser(null);
      if (e.status !== 401) setError(e.message);
    });
  }, []);
  const props = { user, session, run, home, setSession, busy };
  return (
    <>
      <header>
        <strong>
          <b>H</b> Hirenza
        </strong>
        {user && (
          <nav>
            <button disabled={busy} className="link" onClick={() => run(home)}>
              Dashboard
            </button>
            <button
              className="quiet"
              disabled={busy}
              onClick={() =>
                run(async () => {
                  await api("logout", {});
                  setUser(null);
                  setSession(null);
                })
              }
            >
              Sign out
            </button>
          </nav>
        )}
      </header>
      {error && <div role="alert">{error}</div>}
      {busy && (
        <div className="loading" role="status">
          Working…
        </div>
      )}
      <main>
        {user === undefined ? (
          "Loading…"
        ) : !user ? (
          <Auth {...props} />
        ) : !session ? (
          <Dashboard {...props} />
        ) : session.report ? (
          <Report {...props} />
        ) : (
          <Interview key={session.answers.length} {...props} />
        )}
      </main>
    </>
  );
}
function Auth({ run, home, busy }) {
  const [signup, set] = useState(true);
  const [invite, requireInvite] = useState(false);
  useEffect(() => {
    api("config")
      .then((c) => requireInvite(c.invite))
      .catch(() => requireInvite(true));
  }, []);
  return (
    <div className="columns">
      <div>
        <Guide />
        <small>INTERVIEW STUDIO</small>
        <h1>
          Find your words.
          <br />
          <em>Own the interview.</em>
        </h1>
        <p>
          Practice out loud, tackle a coding problem and leave with a plan for
          your next round.
        </p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const body = Object.fromEntries(new FormData(e.target));
          run(async () => {
            await api(signup ? "register" : "login", body);
            await home();
          });
        }}
      >
        <small>YOUR WORKSPACE</small>
        <h2>{signup ? "Create your account" : "Welcome back"}</h2>
        <label>
          Username
          <input
            name="name"
            autoComplete="username"
            required
            pattern="[A-Za-z0-9_\-]{3,32}"
            placeholder="3–32 letters, digits, _ or -"
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete={signup ? "new-password" : "current-password"}
            minLength="10"
            maxLength="128"
            required
            placeholder="At least 10 characters"
          />
        </label>
        {signup && invite && (
          <label>
            Signup code
            <input name="invite" type="password" required maxLength={128} />
          </label>
        )}
        <button disabled={busy}>
          {signup ? "Create account" : "Sign in"} →
        </button>
        <button type="button" className="link" onClick={() => set(!signup)}>
          {signup ? "Already registered? Sign in" : "Create an account"}
        </button>
      </form>
    </div>
  );
}
function Dashboard({ user, run, setSession, busy, home }) {
  const [resume, setResume] = useState(""),
    [ai, setAI] = useState(false);
  const completed = user.history.filter((h) => h.report).length;
  return (
    <>
      <div className="columns">
        <div>
          <small>YOUR DASHBOARD</small>
          <h1>
            Hi, {user.name}.<br />
            <em>Ready to practice?</em>
          </h1>
          <p>
            {completed} completed · {user.history.length - completed} in
            progress
          </p>
          <Guide />
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const role = e.target.roleField.value;
            run(async () =>
              setSession(await api("interviews", { role, ai, resume })),
            );
          }}
        >
          <small>5 QUESTIONS · SELF-PACED</small>
          <h2>Set up an interview</h2>
          <label>
            Target role
            <select name="roleField">
              {user.roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <details>
            <summary>Use a resume (optional)</summary>
            <label>
              Text PDF · up to 2 MB, first 4 pages
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  const data = new FormData();
                  data.append("file", file);
                  run(async () => {
                    if (file.size > 2000000) throw Error("PDF exceeds 2 MB.");
                    setResume((await api("resume", data)).text);
                  });
                }}
              />
            </label>
            <textarea
              aria-label="Resume"
              value={resume}
              maxLength={6000}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Paste relevant experience. Remove contact details."
            />
            <p>
              Review the text before starting. Questions may quote your resume.
            </p>
          </details>
          <label>
            <input
              type="checkbox"
              checked={ai}
              disabled={!user.ai}
              onChange={(e) => setAI(e.target.checked)}
            />{" "}
            AI coaching {user.ai ? "" : "· unavailable"}
          </label>
          <p>
            {ai
              ? "Resume text and answers will be sent to the configured AI provider for questions and feedback."
              : "Guided practice uses prepared prompts and coaching notes. No AI scores."}{" "}
            Submitted answers are saved in your account.
          </p>
          <button disabled={busy}>Start interview →</button>
        </form>
      </div>
      <h2>Recent interviews</h2>
      {!user.history.length && (
        <section>Your first saved session will appear here.</section>
      )}
      {user.history.map((h) => (
        <section className="row" key={h.id}>
          <div>
            <strong>{h.role}</strong>
            <p>
              {new Date(h.created).toLocaleString()} · {h.ai ? "AI" : "Guided"}
            </p>
          </div>
          <nav>
            <button
              disabled={busy}
              onClick={() =>
                run(async () => setSession(await api("interviews/" + h.id)))
              }
            >
              {h.report ? "Report" : "Resume"}
            </button>
            <button
              disabled={busy}
              className="quiet"
              onClick={() => {
                if (
                  confirm("Permanently delete this interview and its answers?")
                )
                  run(async () => {
                    await api("interviews/" + h.id, undefined, "DELETE");
                    await home();
                  });
              }}
            >
              Delete
            </button>
          </nav>
        </section>
      ))}
    </>
  );
}
function Interview({ session: s, run, busy, setSession }) {
  const [text, setText] = useState(""),
    [mode, setMode] = useState(""),
    [hint, setHint] = useState("");
  const playback = useRef(null),
    timer = useRef(null),
    recognition = useRef(null),
    index = s.answers.length,
    q = s.questions[index];
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  function stop() {
    clearTimeout(timer.current);
    if (playback.current) {
      playback.current.onend = playback.current.onerror = null;
      playback.current = null;
      window.speechSynthesis?.cancel();
    }
    const rec = recognition.current;
    if (rec) {
      rec.onresult = rec.onend = rec.onerror = null;
      rec.abort();
      recognition.current = null;
    }
    setMode("");
  }
  useEffect(() => () => stop(), []);
  function speak() {
    stop();
    setHint("");
    const voice = new SpeechSynthesisUtterance(q.prompt);
    playback.current = voice;
    voice.lang = "en-IN";
    voice.onend = () => setMode("");
    voice.onerror = () => {
      setMode("");
      setHint(
        "Audio unavailable. Check your device’s English speech voices or read the prompt on screen.",
      );
    };
    setMode("Speaking");
    try {
      speechSynthesis.speak(voice);
    } catch {
      voice.onerror();
    }
  }
  function finishVoice() {
    const rec = recognition.current;
    if (!rec) {
      stop();
      return;
    }
    setMode("Finishing");
    timer.current = setTimeout(() => {
      stop();
      setHint("Dictation timed out. Review the last words before submitting.");
    }, 8000);
    try {
      rec.stop();
    } catch {
      stop();
      setHint("Dictation stopped. Review your answer.");
    }
  }
  function listen() {
    stop();
    setHint("");
    const rec = (recognition.current = new Speech());
    rec.lang = "en-IN";
    rec.continuous = true;
    rec.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const words = e.results[i][0].transcript;
        if (e.results[i].isFinal)
          setText((t) => (t + " " + words).trim().slice(0, 12000));
      }
    };
    const ended = () => {
      clearTimeout(timer.current);
      recognition.current = null;
      setMode("");
    };
    rec.onerror = (e) => {
      const messages = {
        "not-allowed":
          "Microphone access blocked. Allow it in browser settings or type instead.",
        "audio-capture": "No microphone detected. Connect one or type instead.",
        "no-speech": "No speech detected. Try dictating again or type instead.",
        network:
          "The browser speech service is unavailable. Try again or type instead.",
      };
      setHint(
        messages[e.error] ||
          "Dictation unavailable. Try another browser or type instead.",
      );
      rec.onend = null;
      ended();
    };
    rec.onend = ended;
    try {
      rec.start();
      setMode("Listening");
    } catch {
      stop();
      setHint("Please type your answer.");
    }
  }
  return (
    <div className="columns">
      <div>
        <Guide mode={mode} />
        <nav className="controls">
          {mode ? (
            <button
              className="quiet"
              disabled={mode === "Finishing"}
              onClick={finishVoice}
            >
              {mode === "Finishing" ? "Finishing transcript…" : "Stop audio"}
            </button>
          ) : (
            <>
              {window.speechSynthesis && (
                <button className="quiet" onClick={speak}>
                  ▶ Read aloud
                </button>
              )}
              {Speech && (
                <button className="quiet" onClick={listen}>
                  ● Dictate
                </button>
              )}
            </>
          )}
        </nav>
        <p role="status">
          {hint ||
            (Speech
              ? "Your browser may send speech to its voice service. Review the transcript before submitting."
              : "Dictation unavailable in this browser. Type your answer instead.")}
        </p>
      </div>
      <section>
        <small>
          {s.role} · {index + 1} / 5
        </small>
        <progress value={index + 1} max="5" />
        <h2>{q.prompt}</h2>
        {q.code && (
          <p>
            Code editor · Write your solution and tests. Code is reviewed as
            text.
          </p>
        )}
        <textarea
          className={q.code ? "code" : "answer"}
          spellCheck={!q.code}
          aria-label="Answer"
          maxLength={12000}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={q.code ? "// Write your solution" : "Your answer…"}
        />
        <p>
          {text.trim() ? text.trim().split(/\s+/).length : 0} words · Only
          submitted answers are saved.
        </p>
        <button
          disabled={
            !text.trim() || busy || mode === "Listening" || mode === "Finishing"
          }
          onClick={() => {
            stop();
            run(async () =>
              setSession(
                await api("interviews/" + s.id + "/answers", {
                  index,
                  answer: text,
                }),
              ),
            );
          }}
        >
          {index === 4 ? "Finish & review" : "Submit answer"} →
        </button>
      </section>
    </div>
  );
}
function Report({ session: s, run, home }) {
  const r = s.report;
  return (
    <>
      <small>
        {s.role} · {s.ai ? "AI COACHING" : "GUIDED PRACTICE"}
      </small>
      <h1>Interview complete.</h1>
      <section>
        {s.ai ? (
          <>
            <div className="scores">
              {["technical", "clarity", "evidence"].map((k) => (
                <div key={k}>
                  {k}
                  <h2>{r[k]}/10</h2>
                  <progress value={r[k]} max="10" />
                </div>
              ))}
            </div>
            <h3>Strength</h3>
            {r.strength}
            <h3>Improve</h3>
            {r.improvement}
            <p>AI estimates for practice only.</p>
          </>
        ) : (
          <strong>5 answers · {r.words} words</strong>
        )}
        <h3>Next practice</h3>
        {r.practice}
      </section>
      <nav>
        <button onClick={() => run(home)}>Dashboard</button>
        <button className="quiet" onClick={() => window.print()}>
          Print / Save PDF
        </button>
      </nav>
      {s.questions.map((q, i) => (
        <section key={i}>
          <small>QUESTION 0{i + 1}</small>
          <h2>{q.prompt}</h2>
          <article>{s.answers[i]}</article>
          <aside>{q.tip}</aside>
        </section>
      ))}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
