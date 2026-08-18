"""All in One Hub — FastAPI server.

Serves the static hub (index.html, chatbot assets, kb/, context/) and exposes
/api/chat, which calls Azure OpenAI using the keys from .env. The KB retrieval
(TF-IDF cosine over kb/kb-chunks.json) runs in the browser — no vector DB.
"""
from __future__ import annotations

from pathlib import Path

import httpx
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    azure_openai_endpoint: str = ""
    azure_openai_api_key: str = ""
    azure_openai_deployment: str = "gpt-4.1-mini"
    azure_openai_api_version: str = "2025-01-01-preview"


settings = Settings()
app = FastAPI(title="ZenLabs All in One Hub API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: list[ChatMessage]


@app.post("/api/chat")
async def chat(body: ChatRequest):
    if not settings.azure_openai_endpoint or not settings.azure_openai_api_key:
        return {"answer": "LLM is not configured. Check AZURE_OPENAI_* values in .env and restart the server."}

    url = (
        f"{settings.azure_openai_endpoint.rstrip('/')}/openai/deployments/"
        f"{settings.azure_openai_deployment}/chat/completions?api-version={settings.azure_openai_api_version}"
    )
    payload = {
        "messages": [m.model_dump() for m in body.messages],
        "max_tokens": 800,
        "temperature": 0.3,
    }
    headers = {"api-key": settings.azure_openai_api_key, "Content-Type": "application/json"}

    try:
        async with httpx.AsyncClient(timeout=90) as client:
            resp = await client.post(url, json=payload, headers=headers)
    except Exception as e:  # noqa: BLE001
        return {"answer": f"Sorry, I couldn't reach the LLM: {e}"}

    if resp.status_code != 200:
        return {"answer": f"LLM error {resp.status_code}: {resp.text[:300]}"}

    data = resp.json()
    try:
        answer = data["choices"][0]["message"]["content"]
    except (KeyError, IndexError):
        return {"answer": "LLM returned an unexpected response. Check the deployment name in .env."}
    return {"answer": answer}


@app.get("/")
async def index():
    return FileResponse(BASE_DIR / "index.html", headers={"Cache-Control": "no-cache"})


@app.get("/chatbot.css")
async def chatbot_css():
    return FileResponse(BASE_DIR / "chatbot.css", media_type="text/css", headers={"Cache-Control": "no-cache"})


@app.get("/chatbot.js")
async def chatbot_js():
    return FileResponse(BASE_DIR / "chatbot.js", media_type="application/javascript", headers={"Cache-Control": "no-cache"})


@app.get("/apps.js")
async def apps_js():
    return FileResponse(BASE_DIR / "apps.js", media_type="application/javascript", headers={"Cache-Control": "no-cache"})


app.mount("/kb", StaticFiles(directory=str(BASE_DIR / "kb")), name="kb")
app.mount("/context", StaticFiles(directory=str(BASE_DIR / "context")), name="context")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("server:app", host="0.0.0.0", port=8090, reload=True)
