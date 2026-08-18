# Capital Markets Onboarding (zaf-client-onboard-capmarkets)

> Institutional and client onboarding for capital markets — entity classification, document intelligence and trading-ready account setup driven by a 20-step LangGraph pipeline.

## Domain

Capital markets client onboarding — wealth management and institutional clients opening trading/investment accounts with regulatory document requirements.

## Purpose

Automate the onboarding of capital markets clients: classify the entity type, collect and verify documents (formation docs, IDs, tax forms, AML/KYC evidence), run compliance checks, and provision trading-ready accounts with a full audit trail.

## Key Capabilities

- 20-step LangGraph onboarding pipeline covering entity classification → document intake → KYC/AML → risk scoring → account setup
- Entity classification: individual, joint, trust, LLC, corporation, fund
- Document intelligence: extraction and validation of formation and tax documents
- Durable execution via Temporal workflows (retries, human-in-the-loop signals)
- Structured audit trail in PostgreSQL

## Tech Stack

- Backend: FastAPI + LangGraph + Temporal SDK (Python)
- Frontend: React + Vite (capmarkets-onboard-fe)
- Data: PostgreSQL, Temporal server

## Deployment

Azure Container Apps — `capmarkets-onboard-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/dashboard`
