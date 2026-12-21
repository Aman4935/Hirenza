# Hirenza | AI Mock Interview Platform

## Step 1 — Offline interview practice
Extract the project and open index.html in a browser. Choose a role, complete three questions and compare your responses with written coaching notes. Refreshing the page clears the answers. This milestone uses fixed prompts and no AI services.

## How it works
- index.html loads the page and style.css controls layout.
- app.js defines the question bank. Follow setup(), ask() and review() to trace the session.
- Try adding a role to tracks with two [question, tip] pairs. The teamwork question is shared.

## Tests
Run `node test.cjs` with Node.js 18+ for logic tests using a simulated document.
For a real browser test, run these commands from the project directory with Python installed.

```sh
python -m pip install playwright
python -m playwright install chromium
python smoke.py
```

## Roadmap
1. Add a FastAPI endpoint for answer-specific follow-ups, with provider credentials held on the server.
2. Add a feedback rubric and test it against sample answers.
3. Add opt-in history, resume context and voice practice.
