# Hyperlink Engine

> Cross-document hyperlink engine for regulatory submissions — detects, anchors and scores DOCX hyperlinks across eCTD document sets, with Dossplorer integration.

## Domain

Regulatory submissions (pharma / life sciences) — DOCX hyperlink management across eCTD backbone documents for regulatory publishing.

## Purpose

Find and fix broken or missing cross-document hyperlinks in large regulatory document sets: detect hyperlinks, anchor them to targets across documents, validate resolution, and score coverage for submission readiness.

## Key Capabilities

- Ingestion layer for DOCX document sets
- Parsing layer: hyperlink extraction and target resolution
- Detection cascade: pattern-based + agentic detection of linkable references
- Validation layer: broken links, wrong targets, duplicate anchors
- Injection / resolution & anchoring: auto-fix hyperlinks with confidence scoring
- Reporting & scoring: submission-level hyperlink quality scores
- eCTD backbone and document-graph awareness (Neo4j schema options)
- Dossplorer integration
- Run compare and link navigation UI, live pipeline status
- Auth via SuperTokens, GxP compliance alignment

## Architecture

Multi-stage pipeline: ingestion → parsing → detection cascade → validation → resolution & anchoring → reporting, with workers and a queue, orchestrated by agents.

## Deployment

Azure Container Apps — `hyperlink-engine-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io`
