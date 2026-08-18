# Merchant Onboarding (zaf-merchant-onboarding)

> Merchant and payment-processor onboarding — POS/MDR journeys, PCI-aware due diligence and automated account activation built on the Agent Foundry platform.

## Domain

Merchant acquiring / payments — onboarding merchants and payment processors (POS, e-commerce) with PCI DSS awareness, MDR pricing structures and risk checks.

## Purpose

Accelerate merchant sign-up for acquiring banks and payment platforms: guide merchants through business verification, PCI questionnaire assignment, MDR/pricing configuration, and automated account activation — replacing manual underwriting.

## Key Capabilities

- Merchant journey classification (POS, e-commerce, omnichannel)
- PCI DSS due diligence and SAQ assignment
- MDR (merchant discount rate) and pricing configuration
- Business verification, ownership checks and risk screening
- Agent Foundry pattern: channels → orchestration → agent zoo → actions & tools → integrations
- Durable workflows with Temporal

## Tech Stack

- Backend: FastAPI + LangGraph + Temporal (agent-foundry framework)
- Frontend: React + Vite (merchant-onboard-fe)
- Data: PostgreSQL

## Deployment

Azure Container Apps — `merchant-onboard-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/merchant`
