# Payment Orchestrator (zaf-payment-orchestrator)

> End-to-end payment orchestration — smart routing across payment rails, transaction monitoring and settlement workflows, with Phoenix tracing and an agentic UI.

## Domain

Payments infrastructure — routing payment transactions across rails (cards, ACH, wires, real-time networks), monitoring, and settlement reconciliation.

## Purpose

Provide a single orchestration layer for payment operations: intelligently route transactions to the best rail based on cost/speed/risk, monitor flows in real time, handle retries and failures, and settle across systems — observable end-to-end.

## Key Capabilities

- Smart routing engine across payment rails with fallback logic
- Transaction monitoring with latency and error tracking
- Settlement workflows and reconciliation hooks
- Event streaming (Kafka `banking-requests` topic) for asynchronous processing
- Durable workflows via Temporal (retries, saga patterns)
- Arize Phoenix + OpenTelemetry tracing for every transaction
- Agentic UI enhancements for operations teams

## Tech Stack

- Backend: FastAPI + Temporal + Kafka
- Frontend: React + Vite (payment-orchestrator-fe)
- Observability: Arize Phoenix, OpenTelemetry, LangSmith

## Deployment

Azure Container Apps — `payment-orchestrator-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io`
