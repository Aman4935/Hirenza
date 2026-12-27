# Hirenza

Hirenza is a self-hosted interview practice studio built with React, Three.js, FastAPI and SQLAlchemy. The public demo and interview room feature Saimaira, the 3D AI interviewer. Try a sample question with audio before signing up. In the room, your camera appears as a local preview. Choose Hannah or Troy when Groq speech is configured. The dashboard retains the floating guide.

## Avatar and speech

Run `npm ci --include=dev` and `npm run build` before serving a fresh checkout. The prebuild step uses the pinned MIT-licensed @interviewflowai/talking-avatar 0.3.2 package. It extracts the renderer and speech analysis modules from the package source map and copies the viseme model, Microsoft Rocketbox avatars and both licenses to public/assets/interviewer. Keep credits.txt with the deployed assets. Commit public/assets/interviewer with the bundle because Vercel can publish the static files directly from the Git checkout. Check the source map layout before upgrading.

Groq and bundled narration are analyzed locally for mouth shapes before playback. The animation follows the audio output clock and selected speed. Browser speech does not expose the waveform, so device voices use approximate word boundaries when available. Without WebGL the questions remain available as audio and text. No candidate video is sent to the avatar model.

After building, run `node sync-test.cjs` with Chromium installed for Playwright to verify mouth-shape detection, speed and cancellation. Set CHROMIUM_PATH to use an existing Chromium binary.

## Signed-in workspace

Overview shows recent interviews and a weekly goal saved in this browser. Use My interviews to find past reports or resume a session. Performance tracks full interviews separately from drills. From a scored report, retry one question or your three lowest-scoring questions. Drills require camera access and allow two minutes per technical question and 7½ minutes per coding challenge. Each drill saves a separate comparison with the original scores.

## First interview

Create an account, choose Start new interview, select Software Engineer, Machine Learning Engineer or Frontend Developer, and upload your résumé. Check the extracted text before starting. Allow camera access to start. Saimaira reads the introduction and every question aloud by default, including both coding tasks. Five seconds after narration finishes, the microphone opens for spoken questions. Coding questions use the editor only. The introduction is unscored. Distinct project and experience statements plus technical skill areas determine whether the interview has 10, 12 or 14 scored questions. Two required coding submissions occur halfway through and at the end.

The server sets a single deadline from one minute for the introduction, 1/2/3 minutes per easy/medium/hard technical question and 7/10/14 minutes per easy/medium/hard coding task, plus 0–2 randomly selected minutes of extra time. The interviewer reserves time for the follow-up before the session starts. Difficulty estimates use the selected level, question type, prompt complexity and assigned task. The per-question times are pacing suggestions. You can finish early. The server deadline survives reconnects and sign-outs. At expiry, only submitted answers count and empty slots receive zero. If you leave, open the results from your dashboard. Existing five-question sessions retain their original format. Submitted responses persist across sign-ins. Reopen a report to review coaching notes or print it to PDF.

| Mode | Behavior |
| --- | --- |
| Guided | No AI key needed. Uses resume excerpts in prepared questions, a fixed follow-up and a structure checklist. Each detected marker earns 5 points. The checklist cannot judge accuracy. |
| AI | Opt in per interview. AI uses your uploaded resume to generate project, technical and debugging questions and an adaptive follow-up. AI reviews submitted answers and suggests a drill. |

New reports show feedback and a next step for each answer. Each question earns up to 20 points. The raw score is scaled to 100 using 20 points per planned question. If AI grading fails, results explicitly identify the guided checklist fallback. The rating out of five equals total points divided by 20. AI awards up to 10 for correctness and relevance, 5 for clarity and 5 for supporting evidence or tests.

Use a supported browser on localhost or HTTPS for speech features. Spoken questions require microphone permission. Browser recognition may use the browser vendor’s speech service. Hirenza saves submitted text, not audio. Executable tasks use Compiler Explorer with the candidate’s permission. AI feedback is for practice only.

## Code assessment and sign-in

New interviews have two role-specific programming tasks with fixed input and output contracts. Run executes three examples without advancing. Submit code reruns the current source with two additional cases. Each passing case earns four points, overriding AI and checklist grades for those slots. The report shows inputs, expected values and actual outputs. Prior interviews retain the original prompts and text-only grading.

The server sends a generated driver, test inputs and submitted function to Compiler Explorer (godbolt.org) only after consent. Results may be cached. Never include private data in code. The app compares returned values on the server. This is a practice judge using program output, unsuitable for high-stakes assessment. Use the function signature shown in the editor. Return values instead of printing. C++ includes standard headers and Java wraps a static method in Main. New full interviews require code for both tasks. Older sessions and drills can still skip for zero points. Availability depends on the external compiler service. There are 20 preview runs per task and five extra attempts reserved for submission.

Sign up with a username and a password of at least ten characters. Confirm the password in the form. A session cookie expires at browser close with a 12-hour server limit. Selecting Keep me signed in extends the session to seven days. Eight failed attempts within five minutes temporarily block sign-in for that username.

## Run locally on Windows

Use Python 3.12 and Node.js 24 with npm. In PowerShell, run these commands from a new folder.

```powershell
git clone https://github.com/Aman4935/Hirenza.git
cd Hirenza
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
npm ci
npm run build
.\.venv\Scripts\python.exe -m uvicorn main:app --reload
```

Open [Hirenza](http://127.0.0.1:8000) or the [API docs](http://127.0.0.1:8000/docs). SQLite creates hirenza.sqlite in the working directory. Rebuild after editing JSX. On Linux or macOS, use python3.12 and .venv/bin/python. The earlier standalone demo still runs by opening offline/index.html.

## Docker Compose with PostgreSQL

Install Docker with Compose. From the repository root, copy .env.example to .env. Set POSTGRES_PASSWORD to a unique random alphanumeric password of at least 32 characters. Keep this stable for the database volume. Set other optional values before starting.

```sh
docker compose up --build -d
docker compose ps
docker compose logs web
```

Open http://127.0.0.1:8000. Use docker compose down to stop. The records volume holds the database. The Compose configuration binds only to localhost.

## Deploy from GitHub

1. Create a managed PostgreSQL database and a Docker web service on a host that supports GitHub deployments, for example Render. Connect Aman4935/Hirenza, branch main, repository root, Dockerfile. Keep the default container command. The Docker build bundles the frontend and FastAPI serves both UI and API on PORT (default 8000).
2. Put the database connection string in the web service's secret settings as DATABASE_URL. Use the SQLAlchemy driver prefix postgresql+psycopg:// in place of postgres:// or postgresql:// and preserve the rest, including required TLS options. Use a persistent database. Container-local SQLite may disappear after a restart.
3. Set SECURE_COOKIE=1 for HTTPS and INVITE_CODE to a long private signup code. An empty code permits open registration. Use a private preview first. Set the health path to /health.
4. For AI, supply AI_API_KEY as a server secret. AI_URL must be a trusted OpenAI-compatible chat completions endpoint supporting JSON objects. AI_MODEL defaults to gpt-4o-mini. A guided session needs none of these. Native Python reads process environment variables. Compose reads .env. Never put secrets into JSX or Git.
5. Deploy and check /health for {"status":"ok"}. Register, upload a sample resume, start guided practice, submit one answer, refresh, resume, complete and sign back in to verify report persistence. Test the AI option separately with non-sensitive examples before inviting others.

## Data and operational limits

- Passwords use salted scrypt. Login cookies expire in seven days. Interviews are account-scoped. Delete a session from the dashboard. Unsaved drafts disappear on navigation.
- Each new full interview requires a fresh resume upload. Continuing an existing interview and retrying questions reuse the saved questions. Upload a text PDF (first four pages), DOCX or UTF-8 TXT up to 2 MB. Review and edit up to 6,000 extracted characters before starting. An upload receipt is valid for one hour in the same signed-in session and is consumed on successful start. No OCR. Original files are not retained by the app. Prompts may quote resume text. AI mode sends resume text and answers to the configured provider. Remove sensitive details first.
- Before public access, configure request size limits at ingress, rate limits for signup, login, uploads and AI calls, provider spending caps, database backups and retention. Restrict uploads to trusted users until PDF parsing is isolated. This version has no email-based reset, email verification or automated database migrations.
- If the provider fails, retry the same answer. A failed AI request does not advance the session. A guided interview remains available separately.

## API and tests

New full interviews return an introduction before numbered questions. While introduction is present, use index -1 for speech, transcript and answer requests. The first scored question still uses index 0. Send X-Hirenza with value 1 on POST and DELETE requests. Use the login cookie for protected routes. See main.py for routes, coach.py for model calls and questions.json for the guided bank. Tests use a temporary SQLite database by default. TEST_DB can point to a disposable PostgreSQL database and leaves test records there. AI calls are mocked.

```sh
python -m unittest test_api
npm test
npx playwright install chromium
node browser.cjs
```

Run the last command against a disposable local server on port 8000 with no signup code. It creates test accounts. The suite covers desktop and narrow screens, reloading, completing sessions and viewing saved reports.

## Vercel

Import this repository with the FastAPI framework preset. The build command in vercel.json bundles React into public/assets. Connect a PostgreSQL database and supply DATABASE_URL or POSTGRES_URL before deploying. The app requires external storage on Vercel and enables secure cookies automatically. Use INVITE_CODE for a restricted preview. AI_API_KEY remains optional. Verify /health and test sign-in after deployment.

After editing JSX, run `npm run build` and commit public/assets/bundle.js alongside the source. Vercel serves this tracked file directly.

## Groq coaching

For Groq, set GROQ_API_KEY in the server environment and redeploy. Alternatively use AI_API_KEY with a Groq key beginning with gsk_. AI_API_KEY takes priority when both are set. Groq uses its chat completions endpoint and defaults to openai/gpt-oss-120b. Remove conflicting model overrides. Keep credentials in the hosting provider's secret settings. Enable AI coaching on a new interview to use the provider.

Browser tests simulate speech events, including a transcript arriving after Stop. Verify device audio separately using a real browser with English speech voices and microphone permission.

## Interview room and account tools

- Choose Junior, Mid-level or Senior and optionally describe the skills you want to practice. The level changes the debugging prompt and the job focus informs role-specific questions.
- Saimaira reads the question automatically. Choose the voice and speed while paused. Resume retries playback if the browser blocked autoplay.
- Saimaira, the animated 3D interviewer, reacts to speech and listening states. The mandatory camera check runs in the browser. Loss of live video locks the room and interrupts speech until reconnected. The timer keeps running. Leaving the room stops the camera. Camera checks run locally without recording video, identifying people or scoring expressions.
- The dashboard tracks completed sessions, reviewed answers and recent AI score averages. Export reports as JSON or print to PDF. Downloads contain submitted answers and may include resume details.
- Under Account security, generate a recovery code **before** losing your password. Save it privately. Only the latest code works and it is consumed on reset. Password changes and resets revoke all sessions and invalidate old recovery codes. Account deletion removes stored sessions, interviews and recovery codes. There is no email recovery.

## Hands-free practice

Set GROQ_API_KEY on the server. A Groq key in AI_API_KEY also works. Enable the Whisper Large V3 Turbo and Orpheus V1 English models in your Groq organization. If Groq requests model terms, an authorized owner must review them in Groq Console. Voice calls count against the provider quota independently of AI coaching.

- Grant microphone permission when prompted. Recording starts five seconds after the last audio segment ends. The countdown runs again after each spoken prompt. The microphone stays off during coding and opens automatically on the next spoken turn. Hiding the tab interrupts the turn and adds one warning even during manual pause. The third warning across all categories ends the session without a score. Returning replays the question unless a transcript awaits review or the user paused with Escape or Pause.
- After 2.3 seconds of silence, Whisper transcribes the recording. A read-only transcript appears for five seconds before automatic submission. Pause to review longer or re-record to replace the answer. Whisper capture stops after two minutes, after eighteen seconds without speech, or at the upload limit. Missed speech triggers up to two automatic retries with a five-second countdown. Device speech can use the browser’s own recognition service.
- Saimaira’s lip movements follow mouth shapes detected from decoded audio and synchronized with the audio playback clock. Device speech uses word boundaries where available. Reduced motion keeps the 3D scene still.
- If cloud narration is unavailable, standard prompts have prerecorded neural audio generated with Piper en_US-ljspeech-medium (public-domain LJ Speech dataset). Custom questions run locally using Piper en_US-ljspeech-medium through ONNX Runtime Web. During the greeting, the fallback can preload approximately 90 MB of static model and runtime files. Text stays in the browser for local synthesis. If that fails, device speech uses approximate mouth movements. Select Device voice to avoid this model download. Choose Built-in neural for local narration. Whisper still receives recorded answers when configured.
- The frontend build downloads the [LJ Speech model](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/ljspeech/medium) from Hugging Face and verifies its SHA-256 before serving it. Run npm run build before local use. Generated files live in public/assets/neural. On static deployments without these files, the browser retrieves pinned runtime assets from jsDelivr and model weights from Hugging Face, checks SHA-256 integrity, and runs synthesis in a worker. These hosts receive ordinary download metadata. The asset requests contain no prompt, account or résumé text. Run node sync-test.cjs with Chromium to check the viseme timeline.
- Test locally with a disposable server and GROQ_API_KEY=gsk_dummy, then run node voice-test.cjs. This test mocks cloud responses, uses a generated tone and silence, and checks fallback playback, missed speech recovery, tab interruptions, manual pause, automatic advancement and microphone release. Run browser.cjs separately without provider keys.


## Interview monitoring

- The browser blocks copy, cut, paste, drag and drop, and context menus inside an active session, including the editor. Those controls are removed on exit.
- The server records up to three distinct warning IDs with their reasons and receipt times. Existing tab warnings count toward this limit. Repeated delivery of one ID counts once. A terminated session rejects answer, voice and run requests. Refreshing or closing a browser can also trigger a hidden-tab event. Browser reporting is best effort and cannot detect all other windows, devices or tampered clients.
- An on-device worker uses MediaPipe Face Landmarker and EfficientDet Lite0. It estimates direction from the head orientation and iris landmarks. The estimate is sensitive to lighting, eyewear and camera angle. It cannot prove a person was looking at a particular object. Phone detection only covers visible phones and can miss obscured, small or angled devices.
- Each check runs about 1.1 seconds after the previous one finishes. A visible phone requires three consecutive detections, multiple faces four, and a missing face or looking away six. A sustained violation earns another warning after each detection window. Six consecutive flagged frames also count if the camera issue changes. A clear frame resets the camera streak but never removes a warning. Tab exits, context menus, clipboard and drag attempts share the same limit. Related input events within half a second count once.
- The build verifies vision assets against public/assets/vision-assets.json. If local files are unavailable, the browser can retrieve the same pinned files from Google Storage and jsDelivr. No video, frames, landmarks or face counts are uploaded. If the vision worker cannot run, the UI identifies limited coverage and falls back to the [RFB-320 face detector](https://github.com/Linzaer/Ultra-Light-Fast-Generic-Face-Detector-1MB) with ONNX Runtime. See public/assets/face-LICENSE.txt.
- Run node proctor-test.cjs against a disposable local server with CHROMIUM_PATH set. Optionally set FACE_SAMPLE to a front-facing portrait, PHONE_SAMPLE to a clear phone photo, and AWAY_SAMPLE to a turned head photo. The test keeps the phone visible to verify three warnings and closure. Without samples it checks a continuously missing face. Set MIXED_WARNINGS=1 to combine a camera warning with paste and context menu attempts.
