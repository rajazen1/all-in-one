# ZenLabs — All in One Application Hub

A single launchpad for every ZenLabs application: 44 app tiles (business frontends, static web apps, platform UIs) with per-app actions (**Application · Video · PPT · Pitch Deck**) and a built-in AI assistant that answers questions from an application knowledge base.

## What's inside

| Piece | File | Role |
|---|---|---|
| Hub UI | `index.html` | App tiles, search, sidebar |
| App catalog & links | `apps.js` | New apps data + per-tile action buttons (Video/PPT/Pitch Deck URLs) |
| Chatbot UI | `chatbot.css`, `chatbot.js` | FAB + drawer, client-side KB retrieval, citations |
| Backend | `server.py` | FastAPI — serves the UI and `/api/chat` (Azure OpenAI, keys from `.env`) |
| Knowledge base | `context/*.md` | 30 app context documents |
| KB builder | `build_kb.py` | Chunks `context/*.md` into `kb/kb-chunks.json` (TF-IDF index) |

## How it works

```text
context/*.md  ──build_kb.py──▶  kb/kb-chunks.json (TF-IDF chunks)
                                       │
user question ─▶ browser cosine search ─▶ top-5 chunks + system prompt
                                       │
                        POST /api/chat ─▶ Azure OpenAI ─▶ answer + citations
```

- **Retrieval**: lexical TF-IDF cosine similarity in the browser — no vector DB, no embeddings.
- **LLM**: called server-side only, so Azure keys never leave the backend.
- **Buttons**: each tile renders `Application` (app URL), `Video`, `PPT` (one-pagers), `Pitch Deck` (pptx decks) — disabled until a URL is configured in `apps.js`.

## Setup

```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Configure LLM (copy template, fill in real values)
copy .env.example .env    # Windows
cp .env.example .env      # Linux/macOS

# 3. Build the knowledge base (re-run after editing context/*.md)
python build_kb.py

# 4. Run
python -m uvicorn server:app --host 0.0.0.0 --port 8090
```

Open **http://localhost:8090** — the same URL serves the UI and the chat API. Do not open `index.html` directly as a file (the chat requires the backend).

## Adding / editing applications

- **New app tile**: add an entry to `NEW_APPS` in `apps.js` (`kind: 'aca' | 'swa' | 'platform'`; `swa` gets a "Static App" badge).
- **Collateral links**: add to the `LINKS` map in `apps.js`, keyed by tile id (first subdomain label, `-fe` suffix stripped), e.g.:

```js
'digital-onboarding': {
  ppt: [{ label: '', url: 'https://...one-pager.pptx' }],
  pptx: [{ label: '', url: 'https://...deck.pptx' }],
  video: [{ label: '', url: 'https://...demo.mp4' }],
},
```

- **Chatbot knowledge**: add/edit `context/<app>.md` (heading-structured; `##`/`###` become chunks), then `python build_kb.py`. Files named `digital-onboarding.md` and `zenarc.md` get a retrieval priority boost.

## API

- `GET /` — hub UI
- `GET /kb/kb-chunks.json` — KB index
- `POST /api/chat` — `{ "messages": [{ "role": "system|user|assistant", "content": "..." }] }` → `{ "answer": "..." }`
- `GET /context/<file>.md` — raw context documents

## Security

- `.env` is git-ignored; never commit real keys. Use `.env.example` as the template.
- The Azure OpenAI endpoint requires the Zensar VPN when accessed from outside the network.

## Deployment

Single container on Azure Container Apps: the FastAPI server serves both the static UI and the chat endpoint — no separate frontend host needed. Ensure `.env` values are provided as container secrets.
