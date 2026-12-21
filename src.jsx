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
  const [dark, setDark] = useState(() => localStorage.hirTheme === "dark");
  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.hirTheme = dark ? "dark" : "light";
  }, [dark]);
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
        <button className="link theme" onClick={() => setDark(!dark)}>
          {dark ? "☀ Light" : "☾ Dark"}
        </button>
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
          <Interview key={session.id} {...props} />
        )}
      </main>
    </>
  );
}
function Auth({ run, home, busy }) {
  const [reset, resetMode] = useState(false),
    [notice, notify] = useState("");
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
            if (reset) {
              await api("recover", body);
              resetMode(false);
              set(false);
              notify("Password reset. Sign in with your new password.");
              return;
            }
            await api(signup ? "register" : "login", body);
            await home();
          });
        }}
      >
        <small>YOUR WORKSPACE</small>
        {notice && <aside>{notice}</aside>}
        <h2>
          {reset
            ? "Reset password"
            : signup
              ? "Create your account"
              : "Welcome back"}
        </h2>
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
          {reset ? "New password" : "Password"}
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
        {reset && (
          <label>
            One-time recovery code
            <input name="code" required type="password" autoComplete="off" />
          </label>
        )}
        {signup && !reset && invite && (
          <label>
            Signup code
            <input name="invite" type="password" required maxLength={128} />
          </label>
        )}
        <button disabled={busy}>
          {reset ? "Reset password" : signup ? "Create account" : "Sign in"} →
        </button>
        <button
          type="button"
          className="link"
          onClick={() => {
            resetMode(false);
            set(!signup);
            notify("");
          }}
        >
          {signup ? "Already registered? Sign in" : "Create an account"}
        </button>
        {!signup && (
          <button
            type="button"
            className="link"
            onClick={() => {
              resetMode(!reset);
              notify("");
            }}
          >
            {reset ? "Back to sign in" : "Recover with a code"}
          </button>
        )}
      </form>
    </div>
  );
}
function Dashboard({ user, run, setSession, busy, home, setUser }) {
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
            const role = e.target.roleField.value,
              level = e.target.level.value,
              focus = e.target.focusTopic.value;
            localStorage.hirNarrate = e.target.narrate.checked ? "yes" : "no";
            run(async () =>
              setSession(
                await api("interviews", { role, ai, resume, level, focus }),
              ),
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
          <label>
            Experience
            <select name="level" defaultValue="Mid-level">
              <option>Junior</option>
              <option>Mid-level</option>
              <option>Senior</option>
            </select>
          </label>
          <label>
            Job focus (optional)
            <input
              name="focusTopic"
              maxLength={180}
              placeholder="e.g. REST API design and caching"
            />
          </label>
          <label>
            <input
              name="narrate"
              type="checkbox"
              defaultChecked={localStorage.hirNarrate !== "no"}
            />{" "}
            Read every question aloud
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
              ? "Job focus, resume text and answers will be sent to the configured AI provider for questions and feedback."
              : "Guided practice uses prepared prompts and coaching notes. No AI scores."}{" "}
            Submitted answers are saved in your account.
          </p>
          <button disabled={busy}>Start interview →</button>
        </form>
      </div>
      <Progress history={user.history} />
      <Security {...{ busy, run, setUser }} />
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
function Interview(props) {
  const [auto, changeAuto] = useState(localStorage.hirNarrate !== "no");
  const [speed, rate] = useState(Number(localStorage.hirRate) || 1);
  const camera = <Camera />;
  return (
    <div className="studio">
      <div className="toolbar">
        <small>● Interview room</small>
        <label>
          <input
            type="checkbox"
            checked={auto}
            onChange={(e) => {
              const on = e.target.checked;
              localStorage.hirNarrate = on ? "yes" : "no";
              changeAuto(on);
            }}
          />{" "}
          Auto-read
        </label>
        <label>
          Speed{" "}
          <select
            aria-label="Voice speed"
            value={speed}
            onChange={(e) => {
              localStorage.hirRate = e.target.value;
              rate(Number(e.target.value));
            }}
          >
            {[0.8, 1, 1.2, 1.5].map((v) => (
              <option key={v} value={v}>
                {v}×
              </option>
            ))}
          </select>
        </label>
        <Clock key={props.session.answers.length} />
      </div>
      <InterviewTurn {...props} {...{ auto, speed }} />
      {camera}
    </div>
  );
}
function InterviewTurn({ session: s, run, busy, setSession, auto, speed }) {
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
  useEffect(() => {
    setText("");
    setHint("");
    return () => stop();
  }, [index]);
  useEffect(() => {
    if (!auto) {
      if (playback.current) stop();
      return;
    }
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      setHint("Read aloud is unavailable in this browser.");
      return;
    }
    if (!recognition.current) speak();
  }, [index, auto, speed]);
  function speak() {
    stop();
    setHint("");
    const voice = new SpeechSynthesisUtterance(q.prompt);
    playback.current = voice;
    voice.rate = speed;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang === "en-IN") ||
      voices.find((v) => v.lang.startsWith("en"));
    if (preferred) voice.voice = preferred;
    voice.lang = preferred?.lang || "en-US";
    voice.onend = () => {
      playback.current = null;
      setMode("");
    };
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
        <div className="host">
          <small>HIRA · VIRTUAL INTERVIEWER</small>
          <Guide mode={mode} />
        </div>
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
      <section key={index}>
        <small>
          {s.level} · {s.role} · {index + 1} / 5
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
        <button
          className="quiet"
          onClick={() => {
            const a = document.createElement("a");
            a.href = URL.createObjectURL(
              new Blob([JSON.stringify(s, null, 2)], {
                type: "application/json",
              }),
            );
            a.download = "hirenza-report.json";
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 2000);
          }}
        >
          Export JSON
        </button>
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

function Security({ busy, run, setUser }) {
  const [action, choose] = useState("recovery"),
    [message, show] = useState("");
  return (
    <details className="security">
      <summary>Account security</summary>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const body = Object.fromEntries(new FormData(form));
          if (
            action === "delete" &&
            !confirm(
              "Permanently delete your account and all interview history?",
            )
          )
            return;
          show("");
          run(async () => {
            const result = await api("account", { ...body, action });
            form.reset();
            if (result.code)
              show(
                "Save this one-time recovery code privately. It replaces your previous code. " +
                  result.code,
              );
            else if (action === "revoke") show("Other sessions signed out.");
            else setUser(null);
          });
        }}
      >
        <label>
          Action
          <select
            value={action}
            onChange={(e) => {
              choose(e.target.value);
              show("");
            }}
            disabled={busy}
          >
            <option value="recovery">Generate recovery code</option>
            <option value="change">Change password</option>
            <option value="revoke">Sign out other devices</option>
            <option value="delete">Delete my account and interviews</option>
          </select>
        </label>
        <label>
          Current password
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
          />
        </label>
        {action === "change" && (
          <label>
            New password
            <input
              name="replacement"
              type="password"
              minLength={10}
              maxLength={128}
              required
              autoComplete="new-password"
            />
            Changing your password invalidates your recovery code and signs you
            out.
          </label>
        )}
        <button disabled={busy}>Confirm action</button>
        {message && <aside role="status">{message}</aside>}
      </form>
    </details>
  );
}
function Progress({ history }) {
  const scored = history
    .filter((h) => h.ai && h.report)
    .slice(0, 8)
    .reverse();
  const done = history.filter((h) => h.report);
  return (
    <section className="progressCard">
      <small>Practice history</small>
      <div className="metrics">
        <div>
          <strong>{done.length}</strong>Completed
        </div>
        <div>
          <strong>{done.length * 5}</strong>Answers reviewed
        </div>
        <div>
          <strong>{new Set(done.map((d) => d.role)).size}</strong>Roles
          practiced
        </div>
      </div>
      {scored.length > 0 && (
        <>
          <p>Recent AI averages · oldest to newest</p>
          <div className="bars">
            {scored.map((s) => {
              const avg =
                (s.report.technical + s.report.clarity + s.report.evidence) / 3;
              return (
                <div
                  key={s.id}
                  title={
                    s.role + " " + new Date(s.created).toLocaleDateString()
                  }
                >
                  {avg.toFixed(1)}
                  <div style={{ height: avg * 8 + 2 }} />
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
function Camera() {
  const [enabled, toggle] = useState(false),
    [error, notify] = useState("");
  const video = useRef(null);
  useEffect(() => {
    if (!enabled) return;
    let active = true,
      stream;
    async function start() {
      try {
        const capture = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 480 } },
          audio: false,
        });
        if (!active) {
          capture.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = capture;
        video.current.srcObject = capture;
      } catch {
        if (active) {
          toggle(false);
          notify(
            "Camera unavailable. Check permissions or continue without it.",
          );
        }
      }
    }
    start();
    return () => {
      active = false;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [enabled]);
  return (
    <div className="camera">
      {enabled && (
        <video
          ref={video}
          autoPlay
          muted
          playsInline
          aria-label="Local camera preview"
        />
      )}
      <button
        className="quiet"
        onClick={() => {
          notify("");
          toggle(!enabled);
        }}
      >
        {enabled ? "Turn camera off" : "Preview my camera"}
      </button>
      <p>{error || "Private preview · No video recorded or uploaded"}</p>
    </div>
  );
}
function Clock() {
  const [seconds, tick] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const id = setInterval(
      () => tick(Math.floor((Date.now() - start) / 1000)),
      1000,
    );
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock" title="Time on this question">
      {String(Math.floor(seconds / 60)).padStart(2, "0")}:
      {String(seconds % 60).padStart(2, "0")}
    </span>
  );
}
