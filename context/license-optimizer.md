# License Optimizer

> AI-powered license cost & waste optimizer — discovers every SaaS license, detects five waste types, recommends OSS alternatives with TCO, and generates negotiation playbooks. Mirrors the Agent Registry pattern: Discover → Analyze → Optimize → Monitor.

## Domain

SaaS / software asset management (SAM) — license discovery, usage analysis, cost optimization, renewal negotiation and shadow-IT monitoring for enterprises.

## Purpose

Enterprises waste ~30% of license spend on unused seats, duplicate tools, overpriced tiers and AI feature taxes. License Optimizer ingests a license list or company name, discovers the full portfolio, flags waste with dollar impact, suggests open-source or built-in alternatives with total cost of ownership (TCO) comparison, and produces vendor-specific negotiation playbooks aligned to renewal windows.

## Key Capabilities

- Intake: paste a license list or a company name to start analysis
- Ecosystem mapping: checks every license against features already owned (e.g. M365 suite)
- 5 waste types: unused seats, duplicate tools, overpriced tiers, tier mismatch, AI bundling tax
- Alternatives: OSS + competitor replacements with TCO comparison
- Negotiation: vendor-specific playbooks, calendar alignment, target savings, clause checklists
- Renewals & monitoring: renewal alerts, ongoing waste detection, QBR reports

## Agent Pipeline (LangGraph)

1. Intake agent — parses license list / company name, resolves vendor + pricing catalog
2. Ecosystem agent — finds built-in equivalents already paid for
3. Analysis agent — detects the 5 waste types with per-license findings
4. Alternatives agent — maps OSS/competitor options with TCO
5. Negotiation agent — generates renewal playbooks and timing windows
6. Monitoring agent — shadow IT and cost anomaly alerts

## Tech Stack

- Frontend: React 18, TypeScript, Vite, Tailwind CSS, Zustand
- Backend: FastAPI + LangGraph (sequential agent pipeline)
- LLM: Azure OpenAI (GPT-4.1 family)
- Data: PostgreSQL (SQLAlchemy)

## Deployment

Azure Container Apps — `license-optimizer.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io` (backend port 8006). Demo login: `demo` / `demo123`.
