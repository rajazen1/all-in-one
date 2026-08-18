# RM Portfolio (comb_rm_portfolio_v2)

> Relationship Manager portfolio workspace — leads, clients, portfolio balances, asset allocation, payments and governance in a single view, with an AI bankbot assistant.

## Domain

Wealth / private banking relationship management — portfolio management, lead generation, client 360° views and AI-assisted service for relationship managers.

## Purpose

Give RMs one dashboard to manage their client book end-to-end: track portfolio status and allocation, nurture leads through a generation pipeline, monitor payments and compliance, and chat with a bankbot for product and account questions.

## Tabs / Modules

- Portfolio Management — KPI strip, alerts, portfolio allocation charts, client lists, credit overview, emails, todos, appointment scheduling
- Lead Management — lead generation flow with pipeline stages, scoring, and conversion tracking
- Architecture — platform architecture overview page
- BankBot — conversational AI assistant for RM tasks and client questions

## Key Capabilities

- KPI cards: total AUM, client count, opportunities, at-risk accounts
- Charts: allocation (doughnut), performance trends (line/bar), portfolio composition
- RM emails analyzed for intent and next-best-action suggestions
- Appointment slots suggested from availability + client priority
- Governance: audit log of all RM actions

## Tech Stack

- Frontend: React + Vite + Tailwind + Chart.js (comb_rm_portfolio_v2/frontend)
- Backend: FastAPI (port 8010) with seeded demo data
- LLM: Azure OpenAI for email analysis, bankbot and recommendations

## Deployment

Azure Container Apps — `comb-rm-portfolio-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io`
