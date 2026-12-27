"""Authenticated callers supply a recording or a reference to an interview prompt."""

import os
import re
import httpx
from fastapi import HTTPException
from fastapi.responses import Response
import coach

BASE = "https://api.groq.com/openai/v1/audio/"
LIMIT = 3_800_000


def key():
    explicit = os.getenv("GROQ_API_KEY", "").strip()
    generic, url, _ = coach.provider()
    return explicit or (generic if url == coach.GROQ_URL else "")


def chunks(prompt):
    # Split by clause and then word so a request stays below the Orpheus limit.
    text = " ".join(prompt.split())
    parts = []
    while len(text) > 190:
        splits = list(re.finditer(r"[.!?;,:] ", text[:190]))
        boundary = (
            splits[-1].end()
            if splits and splits[-1].end() > 80
            else text.rfind(" ", 0, 190)
        )
        boundary = boundary if boundary > 0 else 190
        parts.append(text[:boundary].strip())
        text = text[boundary:].strip()
    if text:
        parts.append(text)
    return parts


def request(endpoint, **kwargs):
    secret = key()
    if not secret:
        raise HTTPException(
            503, "Groq voice is unavailable. Use built-in neural or device speech."
        )
    try:
        response = httpx.post(
            BASE + endpoint,
            headers={"Authorization": "Bearer " + secret},
            timeout=30,
            **kwargs,
        )
    except httpx.HTTPError:
        raise HTTPException(504, "Speech service timed out. Try again.") from None
    if response.status_code == 429:
        raise HTTPException(429, "Groq speech limit reached. Wait before retrying.")
    if response.is_error:
        try:
            code = response.json()["error"]["code"]
        except (ValueError, KeyError, TypeError):
            code = None
        if code == "model_terms_required":
            raise HTTPException(
                503, "The site owner must review the Orpheus terms in Groq Console."
            )
        if response.status_code in (401, 403):
            raise HTTPException(
                503, "Groq denied speech access. Check model permissions."
            )
        raise HTTPException(502, "Groq could not process this speech request.")
    return response


def narrate(prompt, part, voice):
    # Keep technical names intelligible when read aloud.
    prompt = re.sub(r"\b(React|Express|Node)\.js\b", r"\1 J S", prompt, flags=re.I)
    prompt = re.sub(r"\b(API|JWT|HTML|CSS|HTTP|AWS|AI|UI)\b", lambda match: " ".join(match[0]), prompt)
    segments = chunks(prompt)
    if not 0 <= part < len(segments):
        raise HTTPException(404, "No such audio segment.")
    audio = request(
        "speech",
        json={
            "input": segments[part],
            "model": "canopylabs/orpheus-v1-english",
            "voice": voice,
            "response_format": "wav",
        },
    ).content
    if not audio.startswith(b"RIFF") or len(audio) > 4_000_000:
        raise HTTPException(502, "Unable to play this question.")
    return Response(
        audio, media_type="audio/wav", headers={"X-Parts": str(len(segments))}
    )


def transcribe(audio):
    if len(audio) > LIMIT:
        raise HTTPException(413, "Recording too large. Try a shorter answer.")
    if audio.startswith(b"\x1aE\xdf\xa3"):
        fmt = "webm"
    elif audio.startswith(b"OggS"):
        fmt = "ogg"
    elif audio[4:8] == b"ftyp":
        fmt = "mp4"
    elif audio.startswith(b"RIFF") and audio[8:12] == b"WAVE":
        fmt = "wav"
    else:
        raise HTTPException(422, "Unrecognized recording format.")
    result = request(
        "transcriptions",
        files={"file": ("answer." + fmt, audio, "audio/" + fmt)},
        data={
            "model": "whisper-large-v3-turbo",
            "language": "en",
            "response_format": "verbose_json",
            "temperature": "0",
        },
    )
    try:
        data = result.json()
        text = data["text"].strip()
        segments = data.get("segments") or []
        if not text or (
            segments
            and all(float(seg.get("no_speech_prob", 0)) > 0.8 for seg in segments)
        ):
            raise ValueError()
    except (AttributeError, ValueError, KeyError, TypeError):
        raise HTTPException(
            422, "No clear speech detected. Please try again."
        ) from None
    return {"text": text}
