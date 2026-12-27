import { Monitoring, useProctor, reasons } from "./Proctor";
import {
  Search,
  X,
  Timer,
  Play,
  Square,
  Mic,
  Volume2,
  LayoutDashboard,
  CirclePlus,
  History,
  ChartNoAxesCombined,
  Settings2,
  Menu,
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
  LogOut,
  AudioLines,
  Sparkles,
  MessagesSquare,
  CalendarDays,
  Video,
  Target,
  Trophy,
  Check,
  CodeXml,
  BrainCircuit,
  PanelsTopLeft,
  ChevronRight,
  Trash2,
} from "lucide-react";
import { basicSetup } from "codemirror";
import { EditorView, keymap } from "@codemirror/view";
import { Compartment } from "@codemirror/state";
import { indentWithTab } from "@codemirror/commands";
import { oneDark } from "@codemirror/theme-one-dark";
import { python } from "@codemirror/lang-python";
import { javascript } from "@codemirror/lang-javascript";
import { cpp } from "@codemirror/lang-cpp";
import { java } from "@codemirror/lang-java";
import { narrate, record, backup, speechParts } from "./voice";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import Interviewer from "./Interviewer";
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
  const [dark, setDark] = useState(() => localStorage.hirTheme !== "light");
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
    setPage(0);
    setSession(null);
  }
  useEffect(() => {
    home().catch((e) => {
      setUser(null);
      if (e.status !== 401) setError(e.message);
    });
  }, []);
  const camera = useRef(null);
  async function enter(path, setup) {
    const stream = await openCamera();
    try {
      const data = await api(path, setup && { ...setup, camera_active: true });
      if (data.report) release(stream);
      else camera.current = stream;
      setSession(data);
    } catch (e) {
      release(stream);
      throw e;
    }
  }
  const [page, setPage] = useState(0);
  function go(n) {
    if (session)
      run(async () => {
        await home();
        setPage(n);
      });
    else setPage(n);
  }
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [user?.name, page, session?.id, session?.report, session?.introduction, session?.answers.length]);
  useEffect(() => {
    if (!user) setPage(0);
  }, [user]);
  const props = {
    user,
    session,
    run,
    home,
    setSession,
    busy,
    enter,
    camera,
    go,
    page,
    dark,
    setDark,
    setUser,
  };
  const [authPage, authTo] = useState(null);
  useEffect(() => {
    if (user) authTo(null);
  }, [user]);
  const access = useRef(null);
  useEffect(() => {
    if (authPage && !user) access.current?.showModal();
  }, [authPage, user]);
  function start(signup) {
    authTo({ signup });
    setError("");
  }
  if (!user)
    return (
      <div className="landing">
        <header className="publicnav">
          <div className="brand">
            <span>
              <AudioLines />
            </span>
            Hirenza
          </div>
          <nav>
            <a href="#demo">Live demo</a>
            <a href="#guide">How it works</a>
            <a href="#questions">FAQs</a>
          </nav>
          <div className="navbuttons">
            <button
              className="link theme"
              aria-label={dark ? "Light mode" : "Dark mode"}
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="loginNav" onClick={() => start(false)}>
              Log in
            </button>
            <button onClick={() => start(true)}>
              Get started <ArrowRight size={16} />
            </button>
          </div>
        </header>
        <main>
          <Lobby start={start} paused={!!authPage} />
          {authPage && (
            <dialog id="access" ref={access} aria-label="Hirenza account"
              onCancel={e => { if (busy) e.preventDefault(); }}
              onClose={() => authTo(null)}>
              <button className="link dismiss" aria-label="Close" disabled={busy} onClick={() => access.current.close()}><X size={20}/></button>
              {user === undefined ? (
                <p>Loading Hirenza…</p>
              ) : (
                <Auth
                  {...props}
                  authPage={authPage}
                  error={error}
                  clear={() => setError("")}
                />
              )}
            </dialog>
          )}
          <div id="guide">
            <Walkthrough />
          </div>
          <div className="onboard">
            <div id="questions">
              <small>FAQs</small>
              <h2>Before your first interview</h2>
            </div>
            <div>
              {[
                [
                  "Do I need a camera?",
                  "Yes. Check your camera on the dashboard first. Video stays on your device. If you disconnect, the questions lock while the timer continues.",
                ],
                [
                  "When does the microphone turn on?",
                  "Five seconds after Saimaira finishes each spoken question. Allow microphone access when prompted. Coding tasks use the editor and leave the mic off.",
                ],
                [
                  "How is my score calculated?",
                  "Each question is worth 20 points. Coding scores use test cases. Choose AI review for relevance and correctness, or guided practice for an answer structure checklist.",
                ],
                [
                  "Do I need a résumé?",
                  "Yes. Upload a PDF, DOCX or text file for every new interview. Review the extracted text before you start.",
                ],
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  return (
    <Workspace {...props}>
      {error && <div role="alert">{error}</div>}
      {busy && (
        <div className="loading" role="status">
          Working…
        </div>
      )}
      <main>
        {!session ? (
          <Dashboard {...props} />
        ) : session.report ? (
          <Report {...props} />
        ) : (
          <Interview key={session.id} {...props} />
        )}
      </main>
    </Workspace>
  );
}
function Lobby({start, paused}) {
  const [pick, choose] = useState(0),
    [tip, reveal] = useState(false),
    [mode, setMode] = useState(""),
    [problem, report] = useState("");
  const meter = useRef(0),
    job = useRef(),
    context = useRef();
  useEffect(() => {
    if (paused) stop();
  }, [paused]);
  const samples = [
    [
      "Software",
      "Two customers try to reserve the last seat. How would you prevent double booking?",
      "Explain how a unique constraint or transaction handles simultaneous requests. Include a test for that race.",
    ],
    [
      "ML",
      "A fraud model has 99% accuracy. What would you check before trusting it?",
      "Check how many transactions are fraudulent. Compare precision and recall with the cost of missing a case.",
    ],
    [
      "Frontend",
      "How would you make a search box responsive on a slow connection?",
      "Discuss debouncing, cancelling stale requests and updating the DOM only with the latest response.",
    ],
  ];
  function stop() {
    job.current?.abort();
    setMode("");
  }
  useEffect(() => {
    const hide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      job.current?.abort();
      context.current?.close();
    };
  }, []);
  async function play() {
    if (mode) {
      stop();
      return;
    }
    reveal(false);
    report("");
    const { signal } = (job.current = new AbortController());
    setMode("Preparing voice");
    try {
      context.current ??= new AudioContext();
      await backup({
        prompt: samples[pick][1],
        ctx: context.current,
        signal,
        meter,
        mode: setMode,
        speed: 1,
      });
    } catch {
      if (!signal.aborted)
        report(
          "Couldn’t play audio. Check browser sound permissions and try again.",
        );
    } finally {
      if (!signal.aborted) setMode("");
    }
  }
  return (
    <div className="portal spotlight">
      <div className="copy">
        <small>
          <AudioLines size={17} />
          AI interview practice
        </small>
        <h1>
          Practice today.
          <br />
          <em>Interview better.</em>
        </h1>
        <p className="intro">Meet Saimaira, your AI interviewer. Practise out loud and get feedback on every answer.</p>
        <div className="cta">
          <button onClick={() => start(true)}>Start practising <ArrowRight size={18}/></button>
          <button className="quiet" onClick={play}>{mode ? <Square size={15}/> : <Play size={16}/>}{mode ? "Stop sample" : "Play demo"}</button>
        </div>
        <div className="facts">
          <span>
            <Timer />
            Adaptive timer
          </span>
          <span>
            <MessagesSquare />
            8–12 technical
          </span>
          <span>
            <CodeXml />2 coding tasks
          </span>
        </div>
      </div>
      <div className="broadcast" id="demo">
        <div className="screen">
          <Interviewer mode={mode} meter={meter} />
          <div className="caption">
            <div>
              <small>{tip ? "Coaching tip" : "Sample question"}</small>
              <button
                onClick={() => {
                  stop();
                  reveal(!tip);
                }}
              >
                {tip ? "Back to question" : "Show coaching tip"}{" "}
                <ChevronRight size={15} />
              </button>
            </div>
            <p aria-live="polite">{samples[pick][tip ? 2 : 1]}</p>
            <div>
              <button
                className="listen"
                aria-label={mode ? "Stop demo" : "Hear a question"}
                onClick={play}
              >
                {mode ? <Square size={14} /> : <Play size={15} />}
              </button>
              <Wave meter={meter} />
            </div>
          </div>
        </div>
        <div className="roles">
          {samples.map(([name], i) => (
            <button
              key={i}
              aria-pressed={i === pick}
              onClick={() => {
                stop();
                choose(i);
                reveal(false);
                report("");
              }}
            >
              {name}
            </button>
          ))}
        </div>
        {problem && <p role="alert">{problem}</p>}
      </div>
    </div>
  );
}
function Wave({ meter }) {
  const el = useRef(null);
  useEffect(() => {
    const id = setInterval(() => {
      el.current?.style.setProperty("--power", meter.current);
    }, 50);
    return () => clearInterval(id);
  }, [meter]);
  return (
    <div aria-hidden="true" ref={el} className="waves">
      {Array.from({ length: 54 }, (_, i) => (
        <span
          key={i}
          style={{
            height: 5 + 18 * Math.sin(i * 17) ** 2,
            animationDelay: -i * 0.11 + "s",
          }}
        />
      ))}
    </div>
  );
}
function Walkthrough() {
  return (
    <div className="walk">
      <small>How it works</small>
      <h2>From your résumé to your interview report</h2>
      <div>
        {[
          [
            Settings2,
            "Choose your role",
            "Select your experience level and focus. Add a résumé to practise questions about your projects.",
          ],
          [
            Timer,
            "Meet Saimaira",
            "Introduce yourself, then answer 8–12 technical questions and complete two required coding tasks. Harder questions get more time.",
          ],
          [
            ChartNoAxesCombined,
            "Review and retry",
            "See your score and feedback for each answer. Retry your weakest questions and compare your results.",
          ],
        ].map(([Icon, title, copy], i) => (
          <div key={title}>
            <div>
              <Icon />
              <span>0{i + 1}</span>
            </div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
function Auth({ run, home, busy, error, clear, authPage }) {
  const [reset, resetMode] = useState(false),
    [notice, notify] = useState("");
  const [signup, set] = useState(authPage?.signup ?? true);
  useEffect(() => {
    if (authPage) {
      set(authPage.signup);
      resetMode(false);
      toggle(false);
      notify("");
    }
  }, [authPage]);
  const [visible, toggle] = useState(false);
  const [invite, requireInvite] = useState(false);
  useEffect(() => {
    api("config")
      .then((c) => requireInvite(c.invite))
      .catch(() => requireInvite(true));
  }, []);
  return (
    <div className="gate">
      {!reset && (
        <div className="switch">
          {["Sign up", "Log in"].map((v, i) => (
            <button
              key={v}
              type="button"
              disabled={busy}
              aria-pressed={signup === (i === 0)}
              onClick={() => {
                if (signup !== (i === 0)) {
                  clear();
                  set(i === 0);
                  toggle(false);
                  notify("");
                }
              }}
            >
              {v}
            </button>
          ))}
        </div>
      )}
      <form
        key={reset ? "reset" : signup ? "signup" : "login"}
        onSubmit={(e) => {
          e.preventDefault();
          const body = Object.fromEntries(new FormData(e.target));
          run(async () => {
            if ((signup || reset) && body.confirm !== body.password)
              throw Error("Passwords do not match.");
            delete body.confirm;
            body.remember = body.remember === "on";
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
        {error && <div role="alert">{error}</div>}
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
            type={visible ? "text" : "password"}
            autoComplete={signup || reset ? "new-password" : "current-password"}
            minLength="10"
            maxLength="128"
            required
            placeholder="At least 10 characters"
          />
        </label>
        {(signup || reset) && (
          <label>
            Confirm password
            <input
              type={visible ? "text" : "password"}
              name="confirm"
              required
              autoComplete="new-password"
              placeholder="Repeat password"
            />
          </label>
        )}
        <label>
          <input
            type="checkbox"
            checked={visible}
            onChange={(e) => toggle(e.target.checked)}
          />{" "}
          Show password
        </label>
        {!reset && (
          <label>
            <input type="checkbox" name="remember" /> Keep me signed in for 7
            days
          </label>
        )}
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
          {busy
            ? "Please wait…"
            : reset
              ? "Reset password"
              : signup
                ? "Create account →"
                : "Sign in →"}
        </button>
        <button
          type="button"
          className="link alternate"
          onClick={() => {
            clear();
            resetMode(false);
            set(!signup);
            toggle(false);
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
              clear();
              toggle(false);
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
const views = [
  ["Overview", LayoutDashboard],
  ["New interview", CirclePlus],
  ["My interviews", History],
  ["Performance", ChartNoAxesCombined],
  ["Account", Settings2],
];
function QuickNav({ go, busy }) {
  const dialog = useRef(null),
    [query, search] = useState("");
  function show() {
    search("");
    dialog.current.showModal();
  }
  useEffect(() => {
    function key(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!dialog.current.open) show();
        else dialog.current.close();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const options = views
    .map(([name, Icon], i) => ({ name, Icon, i }))
    .filter((x) => x.name.toLowerCase().includes(query.trim().toLowerCase()));
  function select(i) {
    dialog.current.close();
    go(i);
  }
  return (
    <>
      <button className="finder" aria-label="Quick navigation" onClick={show}>
        <Search />
        <span>Jump to…</span>
        <kbd>Ctrl K</kbd>
      </button>
      <dialog
        className="popup"
        ref={dialog}
        aria-label="Quick navigation"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="line">
            <input
              type="search"
              aria-label="Find a page"
              autoFocus
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder="Find a page"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !busy && options.length)
                  select(options[0].i);
              }}
            />
            <button aria-label="Close" onClick={() => dialog.current.close()}>
              <X />
            </button>
          </div>
          {options.map(({ name, Icon, i }) => (
            <button
              disabled={busy}
              key={i}
              className="pick"
              onClick={() => select(i)}
            >
              <Icon />
              {name}
              <ChevronRight />
            </button>
          ))}
          {!options.length && <p>No matching pages.</p>}
        </div>
      </dialog>
    </>
  );
}
function DeviceCheck() {
  const box = useRef(null),
    video = useRef(null),
    request = useRef(0);
  const [status, set] = useState("");
  function stop() {
    request.current++;
    release(video.current?.srcObject);
    if (video.current) video.current.srcObject = null;
  }
  useEffect(() => () => stop(), []);
  async function start() {
    box.current.showModal();
    set("Waiting for camera access…");
    const id = ++request.current;
    try {
      const stream = await openCamera();
      if (id !== request.current || !box.current?.open) {
        release(stream);
        return;
      }
      video.current.srcObject = stream;
      stream.getVideoTracks()[0].onended = () => {
        if (id === request.current)
          set("Camera disconnected. Close this window and try again.");
      };
    } catch (e) {
      if (id === request.current) set(e.message);
    }
  }
  return (
    <>
      <button className="preflight" onClick={start}>
        <Video />
        Check camera
      </button>
      <dialog
        className="popup"
        aria-label="Camera check"
        ref={box}
        onClose={stop}
      >
        <div>
          <div className="line">
            <h2>Camera check</h2>
            <button
              className="quiet"
              aria-label="Close camera"
              onClick={() => box.current.close()}
            >
              <X />
            </button>
          </div>
          <video
            autoPlay
            playsInline
            muted
            ref={video}
            onPlaying={() =>
              set("Camera ready. Check your framing and lighting.")
            }
          />
          <p role="status">{status}</p>
          <p>
            Only you can see this preview. Closing it turns off your camera.
          </p>
        </div>
      </dialog>
    </>
  );
}
function Signal() {
  return (
    <svg
      className="signal"
      aria-hidden="true"
      viewBox="0 0 900 260"
      preserveAspectRatio="none"
    >
      {Array.from({ length: 26 }, (_, i) => (
        <path
          key={i}
          d={`M0 ${215 + i * 3} C320 ${300 - i * 4} 375 ${80 + i * 8} 585 ${175 + i * 3} S785 ${40 + i * 7} 930 ${45 + i * 6}`}
          fill="none"
          stroke={i % 3 === 0 ? "#89fff5" : "#afaaff"}
          strokeWidth="0.85"
        />
      ))}
    </svg>
  );
}
function Activity({ history }) {
  const [offset, move] = useState(0);
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const dates = Array.from({ length: 84 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - 83 + i);
    return d;
  });
  const totals = new Map();
  for (const h of history)
    if (h.report && !h.report.terminated) {
      const day = new Date(h.created).toDateString();
      totals.set(day, (totals.get(day) || 0) + 1);
    }
  const counts = dates.map((d) => totals.get(d.toDateString()) || 0);
  return (
    <section className="activity">
      <div className="line">
        <h2>Practice activity</h2>
        <small>12 weeks</small>
      </div>
      <div className="heat">
        {dates.map((d, i) => (
          <button
            key={i}
            aria-label={d.toDateString() + ", sessions completed " + counts[i]}
            tabIndex={offset === 83 - i ? 0 : -1}
            title={d.toDateString() + " · " + counts[i] + " completed"}
            onKeyDown={(e) => {
              const delta = {
                ArrowLeft: -7,
                ArrowRight: 7,
                ArrowUp: -1,
                ArrowDown: 1,
              }[e.key];
              if (!delta) return;
              e.preventDefault();
              const next = Math.max(0, Math.min(83, i + delta));
              move(83 - next);
              e.currentTarget.parentElement.children[next].focus();
            }}
            onClick={() => move(83 - i)}
            aria-pressed={offset === 83 - i}
            data-count={Math.min(counts[i], 3)}
          />
        ))}
      </div>
      <p>
        {dates[83 - offset].toLocaleDateString(undefined, {
          day: "numeric",
          month: "short",
        })}{" "}
        · {counts[83 - offset]} completed
      </p>
    </section>
  );
}

function Workspace({
  user,
  session,
  busy,
  run,
  home,
  setUser,
  setSession,
  dark,
  setDark,
  page,
  go,
  children,
}) {
  const [menu, open] = useState(false);
  const title = session
    ? session.report
      ? "Interview report"
      : "Interview room"
    : views[page][0];
  return (
    <div
      className={
        "workspace" +
        (menu ? " expanded" : "") +
        (session && !session.report ? " focused" : "")
      }
    >
      {menu && (
        <button
          className="veil"
          aria-label="Close navigation"
          onClick={() => open(false)}
        />
      )}
      <div className="rail">
        <div className="brand">
          <span>
            <AudioLines size={23} />
          </span>
          Hirenza
        </div>
        <small>Workspace</small>
        {views.map(([name, Icon], i) => (
          <button
            key={name}
            disabled={busy}
            aria-current={!session && page === i ? "page" : undefined}
            onClick={() => {
              open(false);
              go(i);
            }}
          >
            <Icon />
            {name}
          </button>
        ))}
        <div className="rail-bottom">
          <button
            disabled={busy}
            onClick={() =>
              run(async () => {
                await api("logout", {});
                setUser(null);
                setSession(null);
              })
            }
          >
            <LogOut />
            Sign out
          </button>
          <div className="identity">
            <span>{user.name[0].toUpperCase()}</span>
            <div>
              <strong>{user.name}</strong>
              <div>Candidate</div>
            </div>
          </div>
        </div>
      </div>
      <div className="desk">
        <div className="deskbar">
          <button
            className="menuBtn"
            aria-label="Open navigation"
            onClick={() => open(true)}
          >
            <Menu />
          </button>
          <strong>{title}</strong>
          {!session && <QuickNav go={go} busy={busy} />}
          <span className="today">
            <CalendarDays size={16} />
            {new Date().toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          {session && (
            <button disabled={busy} onClick={() => go(0)}>
              <ArrowLeft />
              Dashboard
            </button>
          )}
          <button
            aria-label={dark ? "Light mode" : "Dark mode"}
            onClick={() => setDark(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Weekly({ user }) {
  const key = "hir-goal-" + user.name;
  const [goal, change] = useState(Number(localStorage.getItem(key)) || 3);
  const monday = new Date();
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const finished = user.history.filter(
    (h) => h.report && !h.report.terminated && new Date(h.created) >= monday,
  );
  const pct = Math.min(100, (finished.length * 100) / goal);
  return (
    <section className="weekly">
      <div className="line">
        <h2>Weekly goal</h2>
        <select
          aria-label="Weekly session goal"
          value={goal}
          onChange={(e) => {
            change(Number(e.target.value));
            localStorage.setItem(key, e.target.value);
          }}
        >
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <option value={n} key={n}>
              {n} / week
            </option>
          ))}
        </select>
      </div>
      <div className="goal">
        <div className="ring" style={{ "--pct": pct + "%" }}>
          <strong>{Math.round(pct)}%</strong>
        </div>
        <div>
          <strong>
            {finished.length} of {goal} sessions
          </strong>
          <p>
            {pct === 100
              ? "Goal reached this week!"
              : finished.length
                ? "Keep practising this week."
                : "Complete a session to get started."}
          </p>
        </div>
      </div>
      <div className="days">
        {["M", "T", "W", "T", "F", "S", "S"].map((label, i) => {
          const date = new Date(monday);
          date.setDate(date.getDate() + i);
          const count = finished.filter(
            (h) => new Date(h.created).toDateString() === date.toDateString(),
          ).length;
          return (
            <div
              key={i}
              title={date.toDateString() + " · " + count + " sessions"}
            >
              {label}
              <span
                className={
                  count
                    ? "checked"
                    : date.toDateString() === new Date().toDateString()
                      ? "current"
                      : ""
                }
              >
                {count ? <Check size={15} /> : date.getDate()}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Dashboard({
  user,
  run,
  setSession,
  busy,
  home,
  setUser,
  enter,
  page,
  go,
}) {
  const [query, search] = useState(""),
    [filter, choose] = useState("All"),
    [role, setRole] = useState(user.roles[0]);
  const [resume, setResume] = useState(""),
    [planCount, setPlanCount] = useState(null),
    [uploadNote, setUploadNote] = useState(""),
    [uploadId, setUploadId] = useState(""),
    [ai, setAI] = useState(false);
  const done = user.history.filter((h) => h.report && !h.report.terminated);
  const scored = done.filter((h) => h.report.points != null && !h.drill);
  const latest = scored.find((h) => h.report.reviews);
  const active = user.history.find((h) => !h.report && !h.expired);
  const stats = [
    [Video, "Interviews", done.filter((x) => !x.drill).length],
    [
      Target,
      "Average score",
      scored.length
        ? Math.round(
            scored.reduce((a, h) => a + h.report.points, 0) / scored.length,
          ) + "%"
        : "—",
    ],
    [
      Trophy,
      "Best score",
      scored.length
        ? Math.round(Math.max(...scored.map((h) => h.report.points))) + "%"
        : "—",
    ],
    [
      MessagesSquare,
      "Answers reviewed",
      done.reduce((a, h) => a + (h.report.answered ?? 5), 0),
    ],
  ];
  const open = (h) =>
    run(async () =>
      h.report || h.expired
        ? setSession(
            await api(
              "interviews/" + h.id + (h.expired ? "/expire" : ""),
              h.expired ? {} : undefined,
            ),
          )
        : enter("interviews/" + h.id),
    );
  const action = (h) =>
    h.report ? "Report" : h.expired ? "View results" : "Resume";
  const roles = [CodeXml, BrainCircuit, PanelsTopLeft];
  const filtered = user.history.filter(
    (h) =>
      (h.role + " " + (h.ai ? "AI" : "Guided"))
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      (filter === "All" ||
        (filter === "Drills"
          ? h.drill
          : filter === "Completed"
            ? h.report
            : !h.report)),
  );
  const list = (
    <section className="history">
      <div className="line">
        <h2>{page === 0 ? "Recent interviews" : "Interview history"}</h2>
        {page === 0 && (
          <button className="textbtn" onClick={() => go(2)}>
            View all <ArrowRight />
          </button>
        )}
      </div>
      {page === 2 && (
        <div className="filters">
          <input
            aria-label="Search interviews"
            placeholder="Search role or coaching mode"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          <select
            value={filter}
            aria-label="Filter history"
            onChange={(e) => choose(e.target.value)}
          >
            {["All", "Completed", "Unfinished", "Drills"].map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </div>
      )}
      {!filtered.length && (
        <p>
          {user.history.length
            ? "No sessions match your filters."
            : "Completed interviews and saved sessions will appear here."}
        </p>
      )}
      {filtered.slice(0, page === 0 ? 4 : undefined).map((h) => {
        const Icon = roles[user.roles.indexOf(h.role)] || Video;
        return (
          <div className="history-row" key={h.id}>
            <span className="tint">
              <Icon />
            </span>
            <div className="session-title">
              <strong>{h.role}</strong>
              <p>
                {h.drill ? "Drill · " : ""}
                {h.ai ? "AI" : "Guided"} ·{" "}
                {new Date(h.created).toLocaleDateString("en-GB", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
            <span className={"tag " + (h.report ? "finished" : "")}>
              {h.report
                ? h.report.points != null
                  ? h.report.points + "/100"
                  : h.report.terminated ? "Ended" : "Complete"
                : h.expired
                  ? "Expired"
                  : h.submitted + "/" + h.total}
            </span>
            <button className="quiet" disabled={busy} onClick={() => open(h)}>
              {action(h)}
            </button>
            {page === 2 && (
              <button
                className="textbtn"
                aria-label={"Delete " + h.role}
                disabled={busy}
                onClick={() => {
                  if (
                    confirm(
                      "Permanently delete this interview and its answers?",
                    )
                  )
                    run(async () => {
                      await api("interviews/" + h.id, undefined, "DELETE");
                      await home();
                    });
                }}
              >
                <Trash2 />
              </button>
            )}
          </div>
        );
      })}
    </section>
  );
  if (page === 4)
    return (
      <div className="profile">
        <section>
          <small>Candidate profile</small>
          <h1>{user.name}</h1>
          <p>Manage your password, recovery code and active sessions.</p>
          <Security {...{ busy, run, setUser }} />
        </section>
      </div>
    );
  if (page === 2) return list;
  if (page === 1)
    return (
      <div className="setup">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const role = e.target.roleField.value,
              level = e.target.level.value,
              focus = e.target.focusTopic.value;
            if (!uploadId || !resume.trim()) return;
            run(async () => {
              await enter("interviews", {role, ai, resume, upload_id: uploadId, level, focus});
              setUploadId("");
              setResume("");
              setUploadNote("");
            });
          }}
        >
          <small>INTRODUCTION + {uploadId && planCount ? planCount : "10–14"} SCORED QUESTIONS</small>
          <h2>Set up an interview</h2>
          <label>
            Target role
            <select
              name="roleField"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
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
          <p><strong>Voice interview</strong> · Saimaira reads each question. Your microphone opens automatically five seconds later, except during coding. Monitoring continues while paused. Allow microphone access when prompted. Responses are transcribed and submitted after a five-second review.</p>
          <p>{user.voice ? "Groq may process question text and recordings for speech and transcription." : "Your browser may send audio to its speech recognition service."} Use headphones. Press Escape to pause.</p>
          <p>Local neural speech for custom questions may download about 90 MB on first use.</p>
          <div className="resume-box">
            <label>
              Upload resume <span>· required</span>
              <input
                type="file"
                disabled={busy}
                accept=".pdf,.docx,.txt"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  e.target.value = "";
                  setResume("");
                  setUploadNote("");
                  setUploadId("");
                  run(async () => {
                    if (file.size > 2000000)
                      throw Error("Choose a file up to 2 MB.");
                    const data = new FormData();
                    data.append("file", file);
                    const result = await api("resume", data);
                    setPlanCount(result.question_count);
                    setUploadId(result.upload_id);
                    setResume(result.text);
                    setUploadNote(
                      file.name +
                        (result.truncated
                          ? " · Shortened. Review the excerpt below."
                          : " · Text extracted"),
                    );
                  });
                }}
              />
            </label>
            <p>PDF, DOCX or TXT · 2 MB · First 4 PDF pages</p>
            {uploadId && (
              <>
                <div role="status">{uploadNote}</div>
                <textarea
                  aria-label="Resume"
                  value={resume}
                  disabled={busy}
                  maxLength={6000}
                  onChange={(e) => { setPlanCount(null); setResume(e.target.value); }}
                  required placeholder="Review your extracted experience."
                />
                <div className="row">
                  <span>{resume.length} / 6000</span>
                  <button
                    type="button"
                    disabled={busy}
                    className="quiet"
                    onClick={() => {
                      setResume("");
                      setUploadNote("");
                      setUploadId("");
                    }}
                  >
                    Remove
                  </button>
                </div>
                <p>
                  Remove contact details before starting. Questions can quote
                  your resume and are saved with your answers.
                </p>
              </>
            )}
            {resume.trim() && (
              <strong>
                Resume interview · Project questions and a technical follow-up
              </strong>
            )}
          </div>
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
              : "Guided practice scores answer structure with a checklist. Enable AI coaching for a review of correctness and relevance."}{" "}
            Submitted answers are saved in your account.
          </p>
          <p><strong>Proctoring</strong> · The third warning ends the interview without a score. Switching tabs or minimizing counts immediately. Copy, cut, paste, drag and drop, and right-click are blocked and count as warnings. On-device AI flags sustained phone visibility, looking away (estimated from head and eye position), and missing or multiple faces. Ongoing violations earn repeated warnings. All warning types share one limit. Warning reasons and times are saved. Camera frames are never uploaded or saved.</p>
          <button disabled={busy || !uploadId || !resume.trim()}>Start interview →</button>
        </form>
        <section className="brief">
          <span className="tint">
            <Video />
          </span>
          <h2>Interview format</h2>
          {[
            ["Time limit", "Based on difficulty"],
            ["Introduction", "Unscored"],
            ["Technical", (uploadId && planCount ? planCount - 2 : "8–12") + " questions"],
            ["Coding", "2 required tasks"],
            ["Feedback", "Score out of 100"],
          ].map(([k, v]) => (
            <div className="line" key={k}>
              <span>{k}</span>
              <strong>{v}</strong>
            </div>
          ))}
          <aside>
            <strong>Camera required</strong>
            <p>
              Video stays on your device. Losing access locks the room. The
              clock continues even if you leave.
            </p>
          </aside>
          <p>
            Your projects and skills determine the question count. Saimaira sets one
            timer for the whole interview, with more time for harder questions.
            Both coding tasks require a submission.
          </p>
        </section>
      </div>
    );
  const metrics = (
    <div className="stat-grid">
      {stats.map(([Icon, label, value]) => (
        <section key={label}>
          <span className="tint">
            <Icon />
          </span>
          <div>
            <strong>{value}</strong>
            <div>{label}</div>
          </div>
        </section>
      ))}
    </div>
  );
  if (page === 3)
    return (
      <>
        {metrics}
        <div className="panes">
          <div>
            <Performance scored={scored} go={go} />
            {list}
          </div>
          <div>
            <Weekly user={user} />
            <Activity history={user.history} />
          </div>
        </div>
      </>
    );
  return (
    <>
      <div className="welcome">
        <Signal />
        <div className="intro">
          <small>
            <Sparkles size={16} /> Interview studio
          </small>
          <h1>
            {user.history.length ? "Welcome back" : "Welcome"},{" "}
            <span>{user.name}!</span>
          </h1>
          <p>
            {active
              ? "Your " + active.role + " session is waiting."
              : "8–12 technical questions · 2 required coding tasks · Adaptive timer"}
          </p>
          <div className="launch">
            <button
              disabled={busy}
              onClick={() => (active ? open(active) : go(1))}
            >
              {active ? "Continue interview" : "Start new interview"}
              <ArrowRight size={18} />
            </button>
            <DeviceCheck />
          </div>
        </div>
        <div className="orbital" aria-hidden="true">
          <span />
          <span />
          <span />
          <Guide />
          <Sparkles className="star" />
          <AudioLines className="wave" />
        </div>
      </div>
      {metrics}
      <div className="panes">
        <div>
          {user.history.length > 0 && list}
          <section className="paths">
            <div className="line">
              <h2>Practice tracks</h2>
              <small>Choose a role</small>
            </div>
            <div>
              {user.roles.map((name, i) => {
                const Icon = roles[i] || Video;
                return (
                  <button
                    key={name}
                    onClick={() => {
                      setRole(name);
                      go(1);
                    }}
                  >
                    <span>
                      <Icon />
                      <ArrowRight />
                    </span>
                    <strong>{name}</strong>
                    <p>
                      {
                        [
                          "APIs & system design",
                          "Models & evaluation",
                          "JavaScript & UI",
                        ][i]
                      }
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
        <div>
          <Weekly user={user} />
          {latest && (
            <section className="next">
              <small>
                <Sparkles size={16} /> Recommended drill
              </small>
              <h2>Retry your 3 lowest scores</h2>
              <p>
                {latest.role} · {latest.ai ? "AI feedback" : "Guided practice"}{" "}
                · Camera required
              </p>
              <button
                disabled={busy}
                onClick={() =>
                  run(() => enter("interviews/" + latest.id + "/practice", {}))
                }
              >
                Start drill <ArrowRight size={16} />
              </button>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
function Performance({ scored, go }) {
  const rows = scored.slice(0, 8).reverse();
  return (
    <section className="performance">
      <h2>Score trend</h2>
      {rows.length ? (
        <>
          <p>Last {rows.length} full interviews · Oldest to newest</p>
          <div className="plot">
            {rows.map((h, i) => (
              <div
                key={h.id}
                title={
                  h.role + " · " + new Date(h.created).toLocaleDateString()
                }
              >
                <strong>{Math.round(h.report.points)}</strong>
                <span style={{ height: Math.max(2, h.report.points * 1.5) }} />
                {i + 1}
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <p>
            Complete a full interview to see your scores over time. Drills are
            tracked separately.
          </p>
          <button onClick={() => go(1)}>Set up interview</button>
        </>
      )}
    </section>
  );
}
function Interview(props) {
  const [speed, rate] = useState(Number(localStorage.hirRate) || 1);
  const { camera, session: s, setSession, run, busy } = props;
  const preview = useRef(null);
  const [connected, connect] = useState(false);
  const [stream, setStream] = useState(camera.current);
  const [remaining, setRemaining] = useState(() =>
    s.deadline ? Math.ceil(s.deadline - s.server_time) : null,
  );
  const expired = remaining !== null && remaining <= 0;
  const guard = useProctor(s,!expired,setSession);
  const locked = guard.count >= 3;
  const requested = useRef(false);
  useEffect(() => {
    if (!s.deadline) return;
    const start = Date.now();
    const update = () =>
      setRemaining(
        Math.ceil(s.deadline - s.server_time - (Date.now() - start) / 1000),
      );
    update();
    const id = setInterval(update, 250);
    return () => clearInterval(id);
  }, [s]);
  useEffect(() => {
    if (!expired || busy || requested.current) return;
    requested.current = true;
    run(async () => {
      const result = await api("interviews/" + s.id + "/expire", {});
      if (!result.report) requested.current = false;
      setSession(result);
    });
  }, [expired, busy]);
  useEffect(() => {
    if (expired || locked) {
      release(stream);
      return;
    }
    const video = preview.current;
    video.srcObject = stream;
    video.play().catch(() => connect(false));
    const track = stream.getVideoTracks()[0];
    const check = () =>
      connect(live(stream) && video.readyState >= 2 && !video.paused);
    track.onended =
      track.onmute =
      track.onunmute =
      video.onplaying =
      video.onpause =
        check;
    const id = setInterval(check, 250);
    return () => {
      clearInterval(id);
      track.onended =
        track.onmute =
        track.onunmute =
        video.onplaying =
        video.onpause =
          null;
      release(stream);
      video.srcObject = null;
    };
  }, [stream, expired, locked]);
  if (locked) return <section role="alert"><h2>Interview ended</h2>
    <p>Warning 3 of 3. Camera and microphone are off.</p>
    <p>{guard.offline ? "Reconnect to save the result. Retrying automatically…" : "Saving result…"}</p></section>;
  if (expired)
    return (
      <section>
        <h2>Time is up</h2>
        <p>Only submitted answers count. Unanswered questions earn zero.</p>
        {!busy && (
          <button
            onClick={() =>
              run(async () =>
                setSession(await api("interviews/" + s.id + "/expire", {})),
              )
            }
          >
            Get results
          </button>
        )}
      </section>
    );
  const canSubmit = () =>
    live(stream) &&
    !preview.current?.paused &&
    preview.current?.readyState >= 2 &&
    !expired;

  return (
    <div className="studio">
      <div className="toolbar">
        <small>● Interview room</small>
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
        {remaining !== null && (
          <strong className={remaining <= 300 ? "clock urgent" : "clock"}>
            <Timer size={16} /> Time left{" "}
            {String(Math.floor(remaining / 60)).padStart(2, "0")}:
            {String(remaining % 60).padStart(2, "0")}
          </strong>
        )}
      </div>
      <Monitoring preview={preview} connected={connected} guard={guard}/>
      {s.introduction ? (
        <div className="rundown welcome-line">
          <AudioLines size={17}/> Welcome · {s.total} scored questions · {s.duration_minutes} min
        </div>
      ) : (
      <div className="rundown">
        <div className="steps" aria-label="Question progress">
          {Array.from({ length: s.total }, (_, i) => (
            <span
              key={i}
              className={
                i < s.answers.length
                  ? "answered"
                  : i === s.answers.length
                    ? "current"
                    : ""
              }
            >
              {i < s.answers.length ? <Check size={14} /> : i + 1}
            </span>
          ))}
        </div>
      </div>
      )}
      <InterviewTurn {...props} {...{ speed, connected, canSubmit }}>
        <div className={connected ? "camera inset" : "camera reconnect"}>
          <video
            playsInline
            muted
            ref={preview}
            aria-label="Local camera preview"
          />
          {connected ? (
            <span>You · Local</span>
          ) : (
            <section>
              <h2>Camera required</h2>
              <p>Waiting for live video. Reconnect to continue.</p>
              <button
                disabled={busy}
                onClick={() =>
                  run(async () => {
                    release(stream);
                    setStream(await openCamera());
                  })
                }
              >
                Reconnect camera
              </button>
            </section>
          )}
        </div>
      </InterviewTurn>
    </div>
  );
}
function InterviewTurn({
  children,
  session: s,
  connected,
  canSubmit,
  run,
  busy,
  setSession,
  speed,
  user,
}) {
  const [text, setText] = useState(""),
    [mode, setMode] = useState(""),
    [hint, setHint] = useState("");
  const playback = useRef(null),
    timer = useRef(null),
    recognition = useRef(null),
    intro = !!s.introduction,
    index = intro ? -1 : s.answers.length,
    q = intro ? { prompt: s.introduction } : s.questions[index],
    welcome = index === 0 ? s.welcome : "",
    spoken = welcome ? welcome + " " + q.prompt : q.prompt;
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  const blockedVoice = useRef(0);
  const held = useRef(false), retries = useRef(0);
  const [visible, setVisible] = useState(!document.hidden);
  const [speaker, setSpeaker] = useState(() =>
      localStorage.hirVoice === "device"
        ? "device"
        : user.voice && localStorage.hirVoice !== "local"
          ? (localStorage.hirVoice === "troy" ? "troy" : "hannah")
          : "local",
    );
  const [notice, setNotice] = useState("");
  const [paused, setPaused] = useState(false);
  const job = useRef(null),
    context = useRef(null),
    meter = useRef(0),
    finish = useRef(null),
    clips = useRef(new Map()),
    draft = useRef(text);
  draft.current = text;
  const url = "/api/interviews/" + s.id;
  const cloud = user.voice && speaker !== "device";
  const useWhisper = user.voice && (speaker !== "device" || !Speech);
  const bar = useRef(null);
  useEffect(() => {
    if (!bar.current) return;
    const element = bar.current;
    const id = setInterval(() => {
      element.style.setProperty("--level", meter.current);
    }, 60);
    return () => clearInterval(id);
  }, []);
  function cancel() {
    job.current?.abort();
    job.current = null;
    finish.current = null;
    meter.current = 0;
    meter.word = null;
  }
  function pause(manual = true) {
    held.current = manual;
    stop();
    setNotice("");
    setPaused(true);
  }
  function startJob() {
    stop();
    setPaused(false);
    setHint("");
    const ctrl = new AbortController();
    job.current = ctrl;
    return ctrl.signal;
  }
  function contextForVoice() {
    if (!context.current) context.current = new AudioContext();
    return context.current;
  }
  function submit(answer, extra = {}) {
    if (!canSubmit()) {
      pause();
      return;
    }
    stop();
    held.current = false;
    run(async () => {
      try {
        setSession(
          await api("interviews/" + s.id + "/answers", {
            index,
            answer,
            camera_active: true,
            ...extra,
          }),
        );
      } catch (error) {
        setPaused(true);
        throw error;
      }
    });
  }
  function countdown(label, done) {
    clearTimeout(timer.current);
    const deadline = performance.now() + 5000;
    const tick = () => {
      if (document.hidden || !canSubmit()) return pause(false);
      const remaining = deadline - performance.now();
      if (remaining <= 0) return done();
      setMode(label + " in " + Math.ceil(remaining / 1000) + "s");
      timer.current = setTimeout(tick, Math.min(1000, Math.ceil(remaining)));
    };
    tick();
  }
  function retryListening() {
    if (retries.current >= 2 || document.hidden || !canSubmit()) return false;
    retries.current++;
    stop();
    setNotice("I didn’t catch that. I’ll listen again in five seconds.");
    countdown("Mic", capture);
    return true;
  }
  function afterSpeech() {
    setNotice("");
    setMode("");
    if (!q.code) countdown("Mic", capture);
  }
  function review(value) {
    const transcript = value.trim();
    if (!transcript && retryListening()) return;
    if (!transcript || transcript.length > 12000) {
      pause();
      setHint(transcript ? "Please give a shorter answer." : "No speech detected. Check your microphone.");
      return;
    }
    setText(transcript);
    draft.current = transcript;
    countdown("Sending", () => submit(transcript));
  }
  function resumeTurn() {
    held.current = false;
    retries.current = 0;
    if (document.hidden || !canSubmit()) return;
    if (draft.current && !q.code) {
      setPaused(false);
      review(draft.current);
    } else read();
  }
  async function read() {
    const signal = startJob();
    setNotice("");
    if (speaker === "device") {
      deviceSpeech();
      return;
    }
    setMode("Preparing voice");
    if (cloud && speaker !== "local" && Date.now() >= blockedVoice.current) {
      try {
        await narrate({
          url,
          index,
          voice: speaker,
          ctx: contextForVoice(),
          speed,
          signal,
          meter,
          mode: setMode,
          cache: clips.current,
        });
        if (!signal.aborted) afterSpeech();
        return;
      } catch (e) {
        if (signal.aborted) return;
        if (e.message.includes("Orpheus terms")) blockedVoice.current = Date.now() + 60000;
        setNotice("Cloud speech unavailable. Trying built-in narration.");
      }
    }
    setNotice(intro ? "Saimaira is welcoming you." : blockedVoice.current
      ? "Groq requires Orpheus model approval. Using local neural speech."
      : "Preparing local narration. The first custom question may download about 90 MB.");
    try {
      await backup({
        prompt: spoken,
        ctx: contextForVoice(),
        signal,
        meter,
        mode: setMode,
        speed,
      });
      if (!signal.aborted) {
        setNotice(blockedVoice.current ? "Orpheus approval pending. Using local neural narration." : "Using built-in neural narration.");
        afterSpeech();
      }
    } catch {
      if (!signal.aborted) {
        setNotice(
          "Using device speech for this question. Mouth movement is approximate.",
        );
        deviceSpeech();
      }
    }
  }
  async function capture() {
    if (q.code || document.hidden || !canSubmit()) return pause(false);
    setNotice("");
    const signal = startJob();
    if (!useWhisper) return listen();
    try {
      const transcript = await record({
        url, index, ctx: contextForVoice(), signal, meter, mode: setMode, finish,
      });
      if (!signal.aborted) review(transcript);
    } catch (e) {
      if (signal.aborted) return;
      if (/no (clear )?speech/i.test(e.message) && retryListening()) return;
      pause();
      setHint(e.name === "NotAllowedError"
        ? "Allow microphone access in browser settings, then resume."
        : e.message);
    }
  }
  useEffect(() => {
    function hidden() {
      if (document.hidden && !held.current) pause(false);
      setVisible(!document.hidden);
    }
    function escape(e) {
      if (e.key === "Escape") pause();
    }
    document.addEventListener("visibilitychange", hidden);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("visibilitychange", hidden);
      document.removeEventListener("keydown", escape);
      context.current?.close();
    };
  }, []);
  function stop() {
    cancel();
    clearTimeout(timer.current);
    if (playback.current) {
      playback.current.onboundary = playback.current.onstart = null;
      playback.current.onend = playback.current.onerror = null;
      playback.current = null;
      window.speechSynthesis?.cancel();
    }
    const rec = recognition.current;
    if (rec) {
      rec.onstart = rec.onresult = rec.onend = rec.onerror = null;
      rec.abort();
      recognition.current = null;
    }
    setMode("");
  }
  useEffect(() => {
    setText("");
    draft.current = "";
    setHint("");
    setNotice("");
    retries.current = 0;
    clips.current.clear();
    setPaused(held.current);
    return () => stop();
  }, [index]);
  useEffect(() => {
    if (held.current) return;
    if (!connected || !visible || document.hidden) pause(false);
    else if (!draft.current) read();
    else pause();
  }, [connected, visible, index]);
  function deviceSpeech(parts = speechParts(spoken)) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      pause();
      setHint("Speech playback unavailable. Choose another voice and resume.");
      return;
    }
    const voice = new SpeechSynthesisUtterance(parts.shift());
    playback.current = voice;
    voice.rate = speed;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang === "en-IN" && /natural|neural/i.test(v.name)) ||
      voices.find((v) => v.lang === "en-IN") ||
      voices.find((v) => v.lang.startsWith("en") && /natural|neural/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith("en"));
    if (preferred) voice.voice = preferred;
    voice.lang = preferred?.lang || "en-US";
    // Device speech does not expose PCM. Approximate the visible consonants
    // from word boundaries and return to neutral at the end of each word.
    voice.onstart = () => {
      meter.word = { text: voice.text.toLowerCase(), at: performance.now(), speed };
      meter.current = 0.8;
    };
    voice.onboundary = (e) => {
      if (e.name === "sentence") return;
      const word = voice.text.slice(e.charIndex).split(/\s/)[0];
      meter.word = { text: word.toLowerCase(), at: performance.now(), speed };

      meter.current = 0.85;
      clearTimeout(timer.current);
      timer.current = setTimeout(
        () => (meter.current = 0),
        Math.min(800, word.length * 65) / speed,
      );
    };
    voice.onend = () => {
      playback.current = null;
      clearTimeout(timer.current);
      meter.current = 0;
      meter.word = null;
      if (parts.length) return deviceSpeech(parts);
      afterSpeech();
    };
    voice.onerror = () => {
      meter.current = 0;
      meter.word = null;
      pause();
      setHint(
        "Audio unavailable. Check your sound settings and resume.",
      );
    };
    setMode("Speaking");
    try {
      speechSynthesis.speak(voice);
    } catch {
      voice.onerror();
    }
  }
  function listen() {
    if (!Speech) {
      pause();
      setHint("This browser has no speech recognition. Use a supported browser or enable Groq Whisper.");
      return;
    }
    try {
      const rec = recognition.current = new Speech();
      rec.lang = "en-IN";
      rec.continuous = true;
      rec.interimResults = true;
      let words = "";
      const finishListening = () => {
        if (recognition.current !== rec) return;
        clearTimeout(timer.current);
        setMode("Finishing");
        timer.current = setTimeout(() => {
          pause();
          setHint("No response from the microphone. Please try again.");
        }, 8000);
        try { rec.stop(); } catch { pause(); }
      };
      rec.onstart = () => {
        if (recognition.current !== rec) return;
        setMode("Listening");
        timer.current = setTimeout(finishListening, 12000);
      };
      rec.onresult = (event) => {
        if (recognition.current !== rec) return;
        words = Array.from(event.results, result => result[0].transcript).join(" ");
        setText(words);
        clearTimeout(timer.current);
        timer.current = setTimeout(finishListening, 2300);
      };
      rec.onend = () => {
        if (recognition.current !== rec) return;
        clearTimeout(timer.current);
        recognition.current = null;
        review(words);
      };
      rec.onerror = (event) => {
        if (recognition.current !== rec) return;
        if (event.error === "no-speech" && retryListening()) return;
        pause();
        setHint(event.error === "not-allowed"
          ? "Allow microphone access in browser settings, then resume."
          : "Speech recognition failed. Check your microphone and connection.");
      };
      setMode("Opening mic");
      rec.start();
    } catch {
      pause();
      setHint("Microphone unavailable. Check browser permissions.");
    }
  }
  return (
    <div className={"columns call" + (connected ? "" : " offline-call")}>
      <div className="conference">
        <div className="host">
          <Interviewer mode={paused ? "Paused" : mode} meter={meter} speaker={speaker} />
          {children}
          <div className="soundbars" aria-hidden="true" ref={bar} />
        </div>
        <div hidden={!connected}>
          <div className="voice-options">
            <label>
              Saimaira’s voice
              <select
                value={speaker}
                disabled={!!mode || busy}
                onChange={(e) => {
                  setSpeaker(e.target.value);
                  blockedVoice.current = 0;
                  localStorage.hirVoice = e.target.value;
                  setNotice("");
                }}
              >
                {user.voice && (
                  <>
                    <option value="hannah">Hannah · Groq</option>
                    <option value="troy">Troy · Groq</option>
                  </>
                )}
                <option value="local">Built-in neural</option>
                <option value="device">Device voice</option>
              </select>
            </label>
          </div>
          <nav className="controls" aria-label="Interview audio">
            {(mode || paused) && (
              <button className="quiet" disabled={busy} onClick={paused ? resumeTurn : () => pause()}>
                {paused ? "Resume" : "Pause"}
              </button>
            )}
            {!q.code && text && (paused || mode.startsWith("Sending")) && (
              <button className="quiet" disabled={busy} onClick={() => {
                stop();
                held.current = false;
                retries.current = 0;
                setPaused(false);
                setText("");
                draft.current = "";
                countdown("Mic", capture);
              }}>Re-record</button>
            )}
          </nav>
          <p role="status">
            {hint || notice || (paused ? "Paused · Microphone off" :
              q.code ? "Microphone off during coding." :
              mode === "Listening" ? "Listening now. Pause for 2.3 seconds to finish." :
              mode.startsWith("Sending") ? "Review your transcript before it is sent." :
              mode.startsWith("Mic") ? "Wait for Listening before you speak." :
              "Your microphone will open five seconds after the question.")}
          </p>
        </div>
      </div>
      <section hidden={!connected} key={index}>
        {intro ? (
          <small>Unscored introduction · {s.role}</small>
        ) : (
        <>
        <small>
          {s.level} · {s.role} · {index + 1} / {s.total} ·{" "}
          {q.code ? "Coding" : "Technical"}
          {q.difficulty && ` · ${q.difficulty} · Suggested ${q.minutes} min`}
        </small>
        <progress
          aria-label="Current question"
          value={index + 1}
          max={s.total}
        />
        </>
        )}
        {s.baseline && (
          <aside>
            <strong>Last score · {s.baseline[index].points}/20</strong>
            <div>{s.baseline[index].tip}</div>
          </aside>
        )}
        {welcome && <p className="welcome-reply">{welcome}</p>}
        <h2>{q.prompt}</h2>
        {intro && <p>Aim for 30–60 seconds. Share your background, what you built and your role in it.</p>}
        {s.results?.[index - 1] && (
          <aside>
            Previous task · {s.results[index - 1].passed}/5 tests passed ·{" "}
            {s.results[index - 1].points}/20 points
          </aside>
        )}
        {q.task ? (
          <Coding required={s.coding_required}
            {...{ q, index, url, run, busy, submit, canSubmit, role: s.role }}
          />
        ) : (
          <>
            {q.code && (
              <p>
                Legacy task · Text review only. Start a new interview for
                executable tests.
              </p>
            )}
            {q.code ? (
              <CodeEditor prompt={q.prompt} role={s.role} onChange={setText} />
            ) : (
              <div className="spoken-answer" data-active={mode === "Listening"}>
                <Mic size={22} />
                <strong aria-live="polite">{paused ? "Paused" : mode || "Microphone off"}</strong>
                {text && <p className="transcript">{text}</p>}
              </div>
            )}
            {q.code && <button disabled={!text.trim() || busy} onClick={() => submit(text)}>Submit code →</button>}
          </>
        )}
      </section>
    </div>
  );
}
function Report({ session: s, run, home, busy, enter }) {
  const r = s.report;
  if (r.terminated) return <section>
    <h1>Interview ended</h1>
    <p>Warning limit reached. This session is closed and cannot be resumed. No score was issued.</p>
    {s.tab_exits.map((event,index)=><p key={event.id}>Warning {index+1} · {reasons[event.kind || "tab"]} · {new Date(event.at*1000).toLocaleString()}</p>)}
    <button onClick={()=>run(home)} disabled={busy}>Back to dashboard</button>
  </section>;
  return (
    <>
      <small>
        {s.role} · {s.ai ? "AI COACHING" : "GUIDED PRACTICE"}
      </small>
      <h1>{s.baseline ? "Drill complete." : "Interview complete."}</h1>
      {s.baseline && (
        <section className="compare">
          <h2>Score comparison</h2>
          {s.baseline.map((b, i) => {
            const now = r.reviews[i].points,
              diff = now - b.points;
            return (
              <div className="line" key={i}>
                <span>Question {b.index + 1}</span>
                <span>
                  {b.points} → {now} / 20
                </span>
                <strong>
                  {diff > 0 ? "+" : ""}
                  {diff} pts
                </strong>
              </div>
            );
          })}
        </section>
      )}
      {r.reviews && s.questions.length > 3 && (
        <div className="line retry">
          <span>Retry your three lowest scores · Camera required</span>
          <button
            disabled={busy}
            onClick={() =>
              run(() => enter("interviews/" + s.id + "/practice", {}))
            }
          >
            Start drill →
          </button>
        </div>
      )}
      {s.timed_out && (
        <aside>
          Time expired · {s.answers.length} of {s.questions.length} submitted.
          Unanswered questions earned zero.
        </aside>
      )}
      {r.fallback && (
        <aside>
          AI evaluation was unavailable. Your score uses the guided checklist.
        </aside>
      )}
      {r.reviews && (
        <section className="result-card">
          <div className="result-top">
            <div>
              <strong>{r.points}/100</strong> points
            </div>
            <div>★ {r.rating}/5 rating</div>
          </div>
          <p>
            {r.technical != null
              ? "AI evaluation of relevance, correctness, clarity and evidence."
              : "Guided checklist · 5 points per detected marker for spoken or written responses."}{" "}
            {s.results && "Coding earns 4 points per passing test. "}Each answer
            earns up to 20 points. The total is scaled to 100.
          </p>
          <div className="breakdown">
            {r.reviews.map((review, i) => (
              <a key={i} href={`#answer-${i}`}>
                Q{i + 1}
                <br />
                {review.points}/20
              </a>
            ))}
          </div>
        </section>
      )}
      <section>
        {r.technical != null ? (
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
          <strong>
            {s.answers.length} answers · {r.words} words
          </strong>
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
        <section key={i} id={`answer-${i}`}>
          <small>
            QUESTION {i + 1}
            {r.reviews && ` · ${r.reviews[i].points}/20 points`}
          </small>
          <h2>{q.prompt}</h2>
          <article>{s.answers[i] ?? "No submission"}</article>
          {r.reviews && (
            <nav className="retry">
              <button
                className="quiet"
                disabled={busy}
                onClick={() =>
                  run(() =>
                    enter("interviews/" + s.id + "/practice", { index: i }),
                  )
                }
              >
                Retry question · {q.code ? "7½" : "2"} min
              </button>
              <span>Camera required</span>
            </nav>
          )}
          {s.results?.[i] && !s.results[i].skipped && (
            <TestResults result={s.results[i]} />
          )}
          {r.reviews ? (
            <aside>
              <strong>Answer feedback</strong>
              <p>{r.reviews[i].feedback}</p>
              <strong>Try next</strong>
              <div>{r.reviews[i].next_step}</div>
            </aside>
          ) : (
            <aside>{q.tip}</aside>
          )}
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
    <details open className="security">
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
function live(stream) {
  const t = stream?.getVideoTracks()[0];
  return t?.readyState === "live" && t.enabled && !t.muted;
}
function release(stream) {
  stream?.getTracks().forEach((t) => t.stop());
}
async function openCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 480 } },
      audio: false,
    });
    if (stream.getVideoTracks()[0]?.readyState === "live") return stream;
    release(stream);
  } catch {}
  throw Error(
    "Camera required. Connect a camera, allow video in browser settings and try again.",
  );
}

const languages = {
  Python: python,
  JavaScript: javascript,
  Java: java,
  "C++": cpp,
};
function CodeEditor({ role, prompt, onChange, onLanguage, signature, locked }) {
  const host = useRef(null),
    editor = useRef(null),
    syntax = useRef(new Compartment());
  const [language, select] = useState(
    /javascript/i.test(prompt) || role === "Frontend Developer"
      ? "JavaScript"
      : "Python",
  );
  useEffect(() => {
    const view = new EditorView({
      parent: host.current,
      extensions: [
        basicSetup,
        oneDark,
        keymap.of([indentWithTab]),
        syntax.current.of(languages[language]()),
        EditorView.contentAttributes.of({ "aria-label": "Code solution" }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) onChange(update.state.doc.toString());
        }),
      ],
    });
    editor.current = view;
    return () => view.destroy();
  }, []);
  return (
    <div className="ide" inert={locked ? true : undefined}>
      <label>
        Language
        <select
          value={language}
          onChange={(e) => {
            const next = e.target.value;
            select(next);
            onLanguage?.(next);
            editor.current.dispatch({
              effects: syntax.current.reconfigure(languages[next]()),
            });
          }}
        >
          {Object.keys(languages).map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </label>
      {signature && <code className="signature">{signature}</code>}
      <div ref={host} />
      <small>Tab indents · Esc then Tab leaves the editor</small>
    </div>
  );
}

function TestResults({ result, examples }) {
  const rows =
    result?.cases || examples.map(([args, expected]) => ({ args, expected }));
  return (
    <div className="cases">
      <strong role="status">
        {result
          ? result.language +
            " · " +
            result.passed +
            "/" +
            result.total +
            " tests passed"
          : "Example tests"}
      </strong>
      {result?.error && <pre role="alert">{result.error}</pre>}
      {rows.map((row, i) => (
        <div key={i} className="case-row">
          <span>
            {result ? (row.passed ? "✓ Pass" : "✗ Fail") : "Test " + (i + 1)}
          </span>
          <code>
            solve({row.args.map((a) => JSON.stringify(a)).join(", ")})
          </code>
          <div>
            Expected <code>{JSON.stringify(row.expected)}</code>
            {result && (
              <>
                {" "}
                · Got <code>{row.actual}</code>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function Coding({ required, q, index, url, run, busy, submit, canSubmit, role }) {
  const [language, setLanguage] = useState(
    role === "Frontend Developer" ? "JavaScript" : "Python",
  );
  const [source, setSource] = useState(""),
    [consent, allow] = useState(false),
    [result, show] = useState(null);
  const [message, setMessage] = useState("");
  const disabled = busy || !consent || !source.trim() || source.length > 12000;
  const params = { language, runner_consent: consent };
  function clear() {
    show(null);
    setMessage("");
  }
  function preview() {
    if (!canSubmit()) return;
    clear();
    run(async () => {
      try {
        show(
          await api(url.slice(5) + "/run", {
            ...params,
            index,
            answer: source,
            camera_active: true,
          }),
        );
      } catch (e) {
        setMessage(e.message);
      }
    });
  }
  return (
    <>
      <p>
        Write the function shown below. Return your result without printing it.{" "}
        {language === "Java"
          ? "Use a static method only. java.util is included."
          : language === "C++"
            ? "Standard headers and namespace std are included. Omit main."
            : ""}
      </p>
      <CodeEditor
        role={role}
        prompt={q.prompt}
        locked={busy}
        signature={q.signatures[language]}
        onChange={(v) => {
          clear();
          setSource(v);
        }}
        onLanguage={(v) => {
          clear();
          setLanguage(v);
        }}
      />
      <p>
        {source.length} / 12000 characters · Run checks 3 examples. Submit
        checks all 5 tests, including 2 unseen cases, and advances. Each pass
        earns 4 points.
      </p>
      <label>
        <input
          type="checkbox"
          checked={consent}
          disabled={busy}
          onChange={(e) => allow(e.target.checked)}
        />{" "}
        I agree to send this code and test inputs to Compiler Explorer for
        execution. Results may be cached. Keep secrets out of code.
      </label>
      <nav className="run-actions">
        <button className="quiet" disabled={disabled} onClick={preview}>
          ▶ Run
        </button>
        <button disabled={disabled} onClick={() => submit(source, params)}>
          Submit code →
        </button>
        {!required && (
        <button
          disabled={busy}
          className="link"
          onClick={() => {
            if (
              window.confirm(
                "Skip this task for zero points without sending code?",
              )
            )
              submit("Skipped", { skip: true });
          }}
        >
          Skip
        </button>
        )}
      </nav>
      {message && <p role="alert">{message}</p>}
      <TestResults result={result} examples={q.examples} />
    </>
  );
}
