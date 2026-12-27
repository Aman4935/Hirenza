FROM node:24-bookworm-slim AS frontend
WORKDIR /build
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY src.jsx Guide.jsx voice.js prepare-avatar.cjs prepare-voice.cjs prepare-monitor.cjs Interviewer.jsx Proctor.jsx ./
COPY public public
RUN npm run build

FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PORT=8000
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt && useradd --create-home hirenza && chown hirenza /app
COPY judge.py coach.py speech.py main.py questions.json ./
COPY --from=frontend /build/public public
USER hirenza
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s CMD python -c "import os,urllib.request;urllib.request.urlopen('http://127.0.0.1:'+os.environ['PORT']+'/health',timeout=3)"
CMD ["sh","-c","exec uvicorn main:app --host 0.0.0.0 --port $PORT"]
