# Auto Pitch

> Automated pitch / deck generation — Playwright-driven app exploration, AI-generated user manual and sales pitch deck for any container application. RM and sales enablement.

## Domain

Sales enablement — turning any deployed application into a demo-ready user manual and executive pitch deck.

## Purpose

Give a container URL and Auto Pitch explores the running app with Playwright (clicks, forms, screenshots, event traces), then a LangGraph pipeline generates: app understanding → user manual → product features → market analysis → pain points → value proposition → pitch deck → context MD. Exports include PPTX, DOCX, PDF and Markdown.

## Key Capabilities

- URL input with optional basic-auth credentials
- Playwright auto-exploration with live SSE progress stream
- 9-node LangGraph agent pipeline (app_understander → manual_generator → feature_extractor → market_analyzer → pain_points → value_prop → deck_composer → context_generator → qa_gate)
- Tabbed output: User Manual (Zensar template), Sales Pitch Deck (navy/gold design system), Context MD (replication notes)
- Exports: PPTX, DOCX, PDF, Markdown
- ZenLabs-styled dark UI (violet/cyan gradient)

## Tech Stack

- Frontend: React 18 + TypeScript + Vite + Tailwind + Zustand
- Backend: FastAPI + LangGraph
- Explorer: Playwright (Chromium)
- LLM: Azure OpenAI (GPT-4.1 family)
- Data: PostgreSQL (SQLAlchemy)

## Deployment

Azure Container Apps — `auto-pitch-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io`
