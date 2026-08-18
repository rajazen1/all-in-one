# Assure AI (QA4AI Dashboard)

> Harnessed AI for your business — a unified assurance, observability and governance dashboard across every AI application. Measures AI quality through 7 pillars, runs automated evaluations, red-team probes and LLM-as-judge scoring.

## Domain

AI quality assurance (QA4AI) for banking / BFSI — evaluating correctness, reliability, security, governance, observability, consistency and token economics of AI agents in production.

## Purpose

Give platform teams one console to prove AI applications are safe, reliable and cost-effective before and after production release. Replaces manual AI review with automated evaluation pipelines: synthetic datasets, LLM judges, trajectory analysis, red-team probes and governance event tracking.

## Key Capabilities

- 7 quality pillars: Correctness, Reliability, Security, Governance, Observability, Consistency, Tokenomics
- Metrics catalog: hallucination rate, latency, PII leakage, cost-per-token, context adherence, and more
- Custom evaluations: build datasets, evaluator rules and quality gates per application
- LLM-as-judge with severity scoring and remediation recommendations
- Red-team module: prompt injection, PII and jailbreak probes with security radar
- Trajectory analysis: LangGraph state-graph replay per agent run
- Governance center: policy events, investigations, incident tracking
- Phoenix (Arize) integration for traces, evals and datasets

## Key Screens

Overview, Evaluations, Custom Evaluations, Trajectory, Red Team, Tokenomics, Governance, Incidents, Administration, Metrics Catalog, Project drill-down workspaces per application.

## Tech Stack

- Frontend: React + TypeScript + Vite + Tailwind (qa4ai-dashboard)
- Backend: FastAPI (unified-dash-app), Prometheus + Grafana dashboards
- Observability: Arize Phoenix, OpenTelemetry, LangSmith
- LLM: Azure OpenAI (LLM judges, evaluator generation, RAG chatbot)

## Deployment

Azure Container Apps — `unified-dash-ui.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io`. Application workspace contexts (digital-onboarding, zenarc) power its built-in RAG chatbot.
