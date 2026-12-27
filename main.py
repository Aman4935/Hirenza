import hashlib
import hmac
import os
import re
import secrets
import time
import zipfile
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from io import BytesIO
from pathlib import Path
from typing import Literal
from uuid import uuid4
from xml.etree import ElementTree

from fastapi import Depends, FastAPI, File, HTTPException, Request, Response, UploadFile
from fastapi.exceptions import RequestValidationError
from fastapi.responses import FileResponse, JSONResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from pypdf import PdfReader
from sqlalchemy import (
    JSON,
    Column,
    Integer,
    MetaData,
    String,
    Table,
    create_engine,
    select,
)
from sqlalchemy.exc import IntegrityError

import judge
import coach
import speech

on_vercel = os.getenv("VERCEL") == "1"
database_url = os.getenv("DATABASE_URL") or os.getenv("POSTGRES_URL")
if on_vercel and not database_url:
    raise RuntimeError("Connect PostgreSQL and set DATABASE_URL before deployment.")
database_url = database_url or "sqlite:///hirenza.sqlite"
if database_url.startswith(("postgresql://", "postgres://")):
    database_url = "postgresql+psycopg://" + database_url.split("://", 1)[1]
db = create_engine(database_url, pool_pre_ping=True)
meta = MetaData()
users = Table(
    "accounts",
    meta,
    Column("name", String, primary_key=True),
    Column("password_hash", String),
)
tokens = Table(
    "logins",
    meta,
    Column("digest", String, primary_key=True),
    Column("owner", String),
    Column("expires", Integer),
)
uploads = Table(
    "resume_uploads",
    meta,
    Column("id", String, primary_key=True),
    Column("owner", String, index=True),
    Column("login", String),
    Column("expires", Integer, index=True),
)
sessions = Table(
    "interviews",
    meta,
    Column("id", String, primary_key=True),
    Column("owner", String, index=True),
    Column("version", Integer),
    Column("data", JSON),
)
failed_logins = Table(
    "failed_logins",
    meta,
    Column("id", String, primary_key=True),
    Column("owner", String, index=True),
    Column("expires", Integer, index=True),
)
public = Path(__file__).parent / "public"


@asynccontextmanager
async def lifespan(app):
    meta.create_all(db)
    yield
    db.dispose()


app = FastAPI(title="Hirenza", lifespan=lifespan)
if not on_vercel:
    app.mount("/assets", StaticFiles(directory=public / "assets"), name="assets")


@app.middleware("http")
async def protect(request: Request, call_next):
    if (
        request.method in {"POST", "DELETE", "PUT"}
        and request.headers.get("X-Hirenza") != "1"
    ):
        return JSONResponse({"detail": "Missing X-Hirenza header"}, 403)
    response = await call_next(request)
    response.headers["Cache-Control"] = "no-store"
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    return response


@app.exception_handler(RequestValidationError)
async def invalid(request, exc):
    return JSONResponse({"detail": "Check your input length and required fields."}, 422)


@app.get("/")
def home():
    if on_vercel:
        return RedirectResponse("/index.html")
    return FileResponse(public / "index.html")


@app.get("/health")
def health():
    with db.connect() as c:
        c.execute(select(1))
    return {"status": "ok"}


@app.get("/api/config")
def config():
    return {"invite": bool(os.getenv("INVITE_CODE"))}


class Credentials(BaseModel):
    remember: bool = False
    invite: str = Field(default="", max_length=128)
    name: str = Field(pattern=r"^[a-zA-Z0-9_-]{3,32}$")
    password: str = Field(min_length=10, max_length=128)


def derive(password, salt):
    return hashlib.scrypt(
        password.encode(), salt=salt.encode(), n=2**15, r=8, p=3, maxmem=67108864
    ).hex()


def digest(request):
    return hashlib.sha256(request.cookies.get("hirenza", "").encode()).hexdigest()


def account(request: Request):
    with db.connect() as c:
        name = c.scalar(
            select(tokens.c.owner).where(
                tokens.c.digest == digest(request), tokens.c.expires > time.time()
            )
        )
    if not name:
        raise HTTPException(401, "Sign in to continue.")
    return name


@app.post("/api/register")
@app.post("/api/login")
def authenticate(body: Credentials, request: Request, response: Response):
    name = body.name.lower()
    key = secrets.token_urlsafe(32)
    lifetime = 604800 if body.remember else 43200
    with db.begin() as c:
        if request.url.path.endswith("register"):
            invite = os.getenv("INVITE_CODE")
            if invite and not hmac.compare_digest(
                invite.encode(), body.invite.encode()
            ):
                raise HTTPException(403, "Check your signup code.")
            salt = secrets.token_hex(16)
            try:
                c.execute(
                    users.insert().values(
                        name=name,
                        password_hash=salt + ":" + derive(body.password, salt),
                    )
                )
            except IntegrityError:
                raise HTTPException(409, "Username already taken.") from None
        else:
            now = int(time.time())
            c.execute(failed_logins.delete().where(failed_logins.c.expires <= now))
            attempts = c.scalars(
                select(failed_logins.c.id).where(failed_logins.c.owner == name).limit(8)
            ).all()
            if len(attempts) >= 8:
                raise HTTPException(
                    429, "Too many sign-in attempts. Try again in 5 minutes."
                )
            saved = c.scalar(select(users.c.password_hash).where(users.c.name == name))
            salt, expected = (saved or "missing:invalid").split(":")
            if not hmac.compare_digest(derive(body.password, salt), expected):
                c.execute(
                    failed_logins.insert().values(
                        id=uuid4().hex, owner=name, expires=now + 300
                    )
                )
                return JSONResponse({"detail": "Invalid username or password."}, 401)
        c.execute(failed_logins.delete().where(failed_logins.c.owner == name))
        c.execute(
            tokens.delete().where(
                (tokens.c.expires <= time.time()) | (tokens.c.digest == digest(request))
            )
        )
        c.execute(
            tokens.insert().values(
                owner=name,
                digest=hashlib.sha256(key.encode()).hexdigest(),
                expires=int(time.time()) + lifetime,
            )
        )
    response.set_cookie(
        "hirenza",
        key,
        httponly=True,
        secure=on_vercel or os.getenv("SECURE_COOKIE") == "1",
        samesite="lax",
        max_age=lifetime if body.remember else None,
    )
    return {"name": name}


@app.post("/api/logout")
def logout(request: Request, response: Response):
    with db.begin() as c:
        c.execute(tokens.delete().where(tokens.c.digest == digest(request)))
    response.delete_cookie("hirenza")
    return {"ok": True}


@app.post("/api/resume")
def resume(request: Request, file: UploadFile = File(), name=Depends(account)):
    raw = file.file.read(2_000_001)
    if len(raw) > 2_000_000:
        raise HTTPException(413, "Choose a resume up to 2 MB.")
    ext = Path(file.filename or "").suffix.lower()
    if ext not in {".pdf", ".docx", ".txt"}:
        raise HTTPException(422, "Choose PDF, DOCX or TXT.")
    try:
        truncated = False
        if ext == ".pdf":
            pages = PdfReader(BytesIO(raw)).pages
            truncated = len(pages) > 4
            text = "\n".join(page.extract_text() or "" for page in pages[:4])
        elif ext == ".docx":
            with zipfile.ZipFile(BytesIO(raw)) as archive:
                with archive.open("word/document.xml") as document:
                    xml = document.read(4_000_001)
            if len(xml) > 4_000_000 or b"<!DOCTYPE" in xml or b"\0" in xml:
                raise ValueError()
            root = ElementTree.fromstring(xml)
            text = "\n".join(
                "".join(t.text or "" for t in p.iterfind(".//{*}t"))
                for p in root.iterfind(".//{*}p")
            )
        else:
            text = raw.decode("utf-8-sig")
        text = text.strip()
        if not text or "\0" in text:
            raise ValueError()
    except Exception:
        raise HTTPException(
            422, "No readable text. Upload a text-based file."
        ) from None


    # Only store a short-lived receipt. Candidates can redact the extracted text.
    receipt = uuid4().hex
    with db.begin() as c:
        c.execute(uploads.delete().where(uploads.c.expires <= time.time()))
        c.execute(uploads.insert().values(
            id=receipt, owner=name, login=digest(request), expires=int(time.time())+3600
        ))
    return {"text": text[:6000], "truncated": truncated or len(text) > 6000, "upload_id": receipt,
            "question_count": coach.question_count(text[:6000])}


class Setup(BaseModel):
    camera_active: Literal[True]
    level: Literal["Junior", "Mid-level", "Senior"] = "Mid-level"
    focus: str = Field(default="", max_length=180)
    role: str
    ai: bool = False
    resume: str = Field(min_length=1, max_length=6000)
    upload_id: str = Field(pattern=r"^[a-f0-9]{32}$")


class Answer(BaseModel):
    language: Literal["Python", "JavaScript", "C++", "Java"] | None = None
    runner_consent: bool = False
    skip: bool = False
    camera_active: Literal[True]
    index: int = Field(ge=-1)
    answer: str = Field(min_length=1, max_length=12000)


GREETING = "Hello, I’m Saimaira, your AI interviewer. It’s great to meet you! Could you introduce yourself and tell me about a project you’re proud of?"


def turn_index(data):
    # The introduction is a separate turn, outside the scored question array.
    return -1 if data.get("introduction") else len(data["answers"])


def acknowledgement(answer):
    # Don't repeat names, contact information or free-form input in narration.
    topics = ("Python", "JavaScript", "React", "Java", "SQL", "PostgreSQL",
              "machine learning", "data science", "web development", "FastAPI")
    for topic in topics:
        if re.search(r"\b" + re.escape(topic) + r"\b", answer, re.I):
            return f"Thanks for sharing that. You mentioned {topic}. Let’s explore your work in more detail."
    return "Thanks for introducing yourself! Let’s talk about your experience."


def spoken_prompt(data, index):
    if index == -1:
        return data["introduction"]
    prompt = data["questions"][index]["prompt"]
    if index == 0 and data.get("welcome"):
        return data["welcome"] + " " + prompt
    return prompt


def view(data):
    if (data.get("report") or {}).get("terminated"):
        return {**data, "questions": [], "server_time": time.time()}
    if data["report"] is not None:
        return data
    i = turn_index(data)
    return {
        **data,
        "total": data.get("total", 5),
        "server_time": time.time(),
        "questions": [
            {k: v for k, v in q.items() if k != "tip"}
            for q in data["questions"][: i + 1]
        ],
    }


def owned(sid, name):
    return (sessions.c.id == sid) & (sessions.c.owner == name)


@app.get("/api/dashboard")
def dashboard(name=Depends(account)):
    with db.connect() as c:
        rows = c.scalars(select(sessions.c.data).where(sessions.c.owner == name)).all()
    history = [
        {k: row[k] for k in ("id", "role", "created", "ai", "report")} for row in rows
    ]
    for item, row in zip(history, rows):
        item["drill"] = bool(row.get("baseline"))
        item["submitted"] = len(row["answers"])
        item["total"] = row.get("total", 5)
        item["expired"] = bool(not row["report"] and expired(row))
    return dict(
        name=name,
        roles=list(coach.BANK),
        ai=bool(coach.provider()[0]),
        voice=bool(speech.key()),
        history=sorted(history, key=lambda x: x["created"], reverse=True),
    )


@app.post("/api/interviews", status_code=201)
def start(body: Setup, request: Request, name=Depends(account)):
    if not body.resume.strip():
        raise HTTPException(422, "Review your uploaded resume before starting.")
    receipt = (uploads.c.id == body.upload_id) & (uploads.c.owner == name) & (uploads.c.login == digest(request))
    with db.connect() as c:
        if not c.scalar(select(uploads.c.id).where(receipt, uploads.c.expires > time.time())):
            raise HTTPException(422, "Upload your resume again to start a new interview.")
    if body.role not in coach.BANK:
        raise HTTPException(422, "Unknown role.")
    data = dict(
        id=uuid4().hex,
        created=datetime.now(timezone.utc).isoformat(),
        role=body.role,
        ai=body.ai,
        level=body.level,
        introduction=GREETING,
        coding_required=True,
        questions=coach.plan(
            body.role, body.resume.strip(), body.ai, body.level, body.focus.strip()
        ),
        answers=[],
        report=None,
    )
    # One minute for the introduction, plus up to two minutes of extra time.
    data["extra_minutes"] = secrets.randbelow(3)
    data["duration_minutes"] = 1 + sum(q["minutes"] for q in data["questions"]) + data["extra_minutes"]
    return save_new(data, name, 60 * data["duration_minutes"], receipt)


class Drill(BaseModel):
    camera_active: Literal[True]
    index: int | None = Field(default=None, ge=0)


@app.post("/api/interviews/{sid}/practice", status_code=201)
def practice(sid: str, body: Drill, name=Depends(account)):
    source = load(sid, name)
    reviews = (source["report"] or {}).get("reviews")
    if not reviews or (body.index is not None and body.index >= len(reviews)):
        raise HTTPException(422, "Choose a scored question from a completed interview.")
    indices = (
        [body.index]
        if body.index is not None
        else sorted(range(len(reviews)), key=lambda i: reviews[i]["points"])[:3]
    )
    questions = [source["questions"][i] for i in indices]
    baseline = [
        dict(index=i, points=reviews[i]["points"], tip=reviews[i]["next_step"])
        for i in indices
    ]
    data = dict(
        id=uuid4().hex,
        created=datetime.now(timezone.utc).isoformat(),
        role=source["role"],
        level=source.get("level", "Mid-level"),
        ai=source["ai"],
        questions=questions,
        answers=[],
        report=None,
        baseline=baseline,
        source=sid,
    )
    return save_new(data, name, sum(450 if q.get("code") else 120 for q in questions))


def save_new(data, name, duration, receipt=None):
    data["total"] = len(data["questions"])
    data["deadline"] = time.time() + duration
    with db.begin() as c:
        if receipt is not None and not c.execute(uploads.delete().where(receipt)).rowcount:
            raise HTTPException(409, "This upload was already used. Upload again.")
        c.execute(
            sessions.insert().values(id=data["id"], owner=name, version=turn_index(data), data=data)
        )
    return view(data)


def load(sid, name):
    with db.connect() as c:
        data = c.scalar(select(sessions.c.data).where(owned(sid, name)))
    if not data:
        raise HTTPException(404, "Interview not found.")
    return data


@app.get("/api/interviews/{sid}")
def read(sid: str, name=Depends(account)):
    data = load(sid, name)
    return view(data)


def expired(data):
    return "deadline" in data and time.time() >= data["deadline"]


class ProctorEvent(BaseModel):
    kind: Literal["tab","phone","away","missing","multiple","clipboard","menu","drag"] = "tab"
    event_id: str = Field(pattern=r"^[a-f0-9]{32}$")


@app.post("/api/interviews/{sid}/tab-exit")
@app.post("/api/interviews/{sid}/warning")
def record_warning(sid: str, body: ProctorEvent, name=Depends(account)):
    # Keep the legacy tab_exits storage key for existing sessions. Retries are idempotent.
    with db.begin() as c:
        data = c.scalar(select(sessions.c.data).where(owned(sid, name)).with_for_update())
        if not data:
            raise HTTPException(404, "Interview not found.")
        if not data["report"] and not expired(data):
            exits = data.setdefault("tab_exits", [])
            if not any(e["id"] == body.event_id for e in exits):
                exits.append({"id": body.event_id, "kind": body.kind, "at": int(time.time())})
                index = turn_index(data)
                ended = len(exits) >= 3
                if ended:
                    data["report"] = dict(terminated=True, answered=len(data["answers"]))
                    data.pop("introduction", None)
                    data.pop("welcome", None)
                updated = c.execute(sessions.update().where(
                    owned(sid, name), sessions.c.version == index
                ).values(data=data, version=index + int(ended)))
                if not updated.rowcount:
                    raise HTTPException(409, "Retry this tab event.")
        return {"count": len(data.get("tab_exits", [])), "closed": bool(data["report"])}


@app.post("/api/interviews/{sid}/expire")
def expire(sid: str, name=Depends(account)):
    data = load(sid, name)
    if data["report"] or not expired(data):
        return view(data)
    return conclude(data, name, turn_index(data), True)


@app.delete("/api/interviews/{sid}", status_code=204)
def remove(sid: str, name=Depends(account)):
    with db.begin() as c:
        if not c.execute(sessions.delete().where(owned(sid, name))).rowcount:
            raise HTTPException(404, "Interview not found.")


def evaluate(sid, name, body, final):
    if not body.language or not body.runner_consent or not body.answer.strip():
        raise HTTPException(
            422, "Select a language, enter code and confirm external execution."
        )
    with db.begin() as c:
        data = c.scalar(
            select(sessions.c.data).where(owned(sid, name)).with_for_update()
        )
        if not data:
            raise HTTPException(404, "Interview not found.")
        if body.index < 0 or data["report"] or expired(data) or body.index != turn_index(data):
            raise HTTPException(409, "Reopen the current question.")
        task = data["questions"][body.index].get("task")
        if not task:
            raise HTTPException(422, "No executable task on this question.")
        key = f"runs_{body.index}"
        count = data.get(key, 0)
        if count >= (25 if final else 20):
            raise HTTPException(
                429, "Run limit reached. Submit your solution or skip the task."
            )
        data[key] = count + 1
        updated = c.execute(
            sessions.update()
            .where(owned(sid, name), sessions.c.version == body.index)
            .values(data=data)
        )
        if not updated.rowcount:
            raise HTTPException(409, "Interview changed. Reload the current question.")
    return judge.grade(task, body.language, body.answer, final)


@app.post("/api/interviews/{sid}/run")
def run_code(sid: str, body: Answer, name=Depends(account)):
    return evaluate(sid, name, body, False)


@app.post("/api/interviews/{sid}/answers")
def submit(sid: str, body: Answer, name=Depends(account)):
    data = load(sid, name)
    i = turn_index(data)
    if data["report"] or body.index != i:
        raise HTTPException(409, "Session changed. Reopen it from the dashboard.")
    if expired(data):
        return conclude(data, name, i, True)
    if not body.answer.strip():
        raise HTTPException(422, "Enter an answer.")
    if i == -1:
        data.pop("introduction")
        data["welcome"] = acknowledgement(body.answer)
        return conclude(data, name, i, False)
    if data["questions"][i].get("task"):
        if data.get("coding_required") and body.skip:
            raise HTTPException(422, "Submit code for both required coding questions.")
        result = (
            dict(skipped=True, points=0, passed=0, total=5, cases=[], error="")
            if body.skip
            else evaluate(sid, name, body, True)
        )
        data.setdefault("results", {})[str(i)] = result
    data["answers"].append(
        "Skipped" if body.skip and data["questions"][i].get("task") else body.answer
    )
    if i == 0 and not data.get("baseline"):
        try:
            follow = coach.followup(
                data["role"], data["questions"][0]["prompt"], body.answer, data["ai"]
            )
        except HTTPException:
            follow = coach.followup(data["role"], "", "", False)
        if "total" in data:
            data["questions"][1].update(follow)
        else:
            data["questions"].insert(1, follow)
    return conclude(data, name, i, False)


def conclude(data, name, i, timed_out):
    sid = data["id"]
    if timed_out or len(data["answers"]) == len(data["questions"]):
        data.pop("introduction", None)
        data.pop("welcome", None)
        data["timed_out"] = timed_out
        try:
            data["report"] = coach.assess(data)
        except HTTPException:
            # Preserve submitted work if a provider rejects a long interview.
            data["report"] = coach.assess({**data, "ai": False})
            data["report"]["fallback"] = True
    with db.begin() as c:
        # Preserve a warning recorded during grading or AI follow-up generation.
        current = c.scalar(select(sessions.c.data).where(owned(sid, name)).with_for_update())
        if not current or current["report"]:
            raise HTTPException(409, "This interview is closed.")
        if "tab_exits" in current:
            data["tab_exits"] = current["tab_exits"]
        result = c.execute(
            sessions.update()
            .where(owned(sid, name), sessions.c.version == i)
            .values(data=data, version=i + 1)
        )
        if result.rowcount != 1:
            raise HTTPException(409, "Session changed. Reopen it from the dashboard.")
    return view(data)


# Separate table keeps existing accounts compatible and stores only a recovery digest.
recovery = Table(
    "recovery_codes",
    meta,
    Column("owner", String, primary_key=True),
    Column("digest", String),
)


class AccountAction(BaseModel):
    password: str = Field(min_length=10, max_length=128)
    action: Literal["recovery", "change", "revoke", "delete"]
    replacement: str = Field(default="", max_length=128)


class Reset(Credentials):
    code: str = Field(min_length=20, max_length=100)


def reset_password(c, name, password):
    if len(password) < 10:
        raise HTTPException(422, "Use at least 10 characters.")
    salt = secrets.token_hex(16)
    c.execute(
        users.update()
        .where(users.c.name == name)
        .values(password_hash=salt + ":" + derive(password, salt))
    )
    c.execute(tokens.delete().where(tokens.c.owner == name))
    c.execute(failed_logins.delete().where(failed_logins.c.owner == name))
    c.execute(recovery.delete().where(recovery.c.owner == name))


@app.post("/api/recover")
def recover(body: Reset, response: Response):
    name = body.name.lower()
    with db.begin() as c:
        result = c.execute(
            recovery.delete().where(
                recovery.c.owner == name,
                recovery.c.digest
                == hashlib.sha256(body.code.strip().encode()).hexdigest(),
            )
        )
        if result.rowcount != 1:
            raise HTTPException(400, "Invalid username or recovery code.")
        reset_password(c, name, body.password)
    response.delete_cookie("hirenza")
    return {"ok": True}


@app.post("/api/account")
def manage(
    body: AccountAction, response: Response, request: Request, name=Depends(account)
):
    with db.begin() as c:
        saved = c.scalar(
            select(users.c.password_hash).where(users.c.name == name).with_for_update()
        )
        if not saved:
            raise HTTPException(401, "Sign in again.")
        salt, expected = saved.split(":")
        if not hmac.compare_digest(derive(body.password, salt), expected):
            raise HTTPException(403, "Check your current password.")
        if body.action == "recovery":
            code = secrets.token_urlsafe(30)
            c.execute(recovery.delete().where(recovery.c.owner == name))
            c.execute(
                recovery.insert().values(
                    owner=name, digest=hashlib.sha256(code.encode()).hexdigest()
                )
            )
            return {"code": code}
        if body.action == "revoke":
            c.execute(
                tokens.delete().where(
                    tokens.c.owner == name, tokens.c.digest != digest(request)
                )
            )
            return {"ok": True}
        if body.action == "change":
            reset_password(c, name, body.replacement)
        else:
            for table in (tokens, recovery, sessions, failed_logins, uploads):
                c.execute(table.delete().where(table.c.owner == name))
            c.execute(users.delete().where(users.c.name == name))
    response.delete_cookie("hirenza")
    return {"ok": True}


class Narration(BaseModel):
    index: int = Field(ge=-1, le=16)
    part: int = Field(default=0, ge=0, le=30)
    voice: Literal["hannah", "troy"] = "hannah"


def active_question(sid, name, index, kind):
    with db.begin() as c:
        data = c.scalar(
            select(sessions.c.data).where(owned(sid, name)).with_for_update()
        )
        if not data:
            raise HTTPException(404, "Interview not found.")
        if data["report"] or expired(data) or turn_index(data) != index:
            raise HTTPException(409, "Reopen the current question.")
        # Count retries atomically using the current session version.
        counter = f"{kind}_{index}"
        data[counter] = data.get(counter, 0) + 1
        if data[counter] > (6 if kind == "recording" else 30):
            raise HTTPException(
                429, "Voice retry limit reached for this question."
            )
        row = c.execute(
            sessions.update()
            .where(owned(sid, name), sessions.c.version == index)
            .values(data=data)
        )
        if row.rowcount != 1:
            raise HTTPException(409, "Question already answered.")
    return spoken_prompt(data, index)


@app.post("/api/interviews/{sid}/speech")
def speak_question(sid: str, body: Narration, name=Depends(account)):
    prompt = active_question(sid, name, body.index, "speech")
    return speech.narrate(prompt, body.part, body.voice)


@app.post("/api/interviews/{sid}/transcript")
def transcript(sid: str, index: int, file: bytes = File(), name=Depends(account)):
    active_question(sid, name, index, "recording")
    return speech.transcribe(file)
