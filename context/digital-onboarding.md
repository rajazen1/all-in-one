# Digital Onboarding Platform

> AI-powered, compliance-first bank onboarding — combines a LangGraph supervisor-agent loop with Temporal durable workflows to automate KYC/AML, document intelligence, risk scoring, and human-in-the-loop review across four journey types.

## Domain

Retail and corporate banking customer onboarding — identity verification, document OCR, KYC/AML/OFAC screening, FATCA/CRS classification, credit risk assessment, and automated account opening

## Purpose

Replace manual, paper-heavy bank account opening (3-5 business days) with a conversational AI agent pipeline that opens a fully functional US bank account in under 4 minutes. A LangGraph supervisor-agent loop guides customers through identity verification, document upload and OCR extraction, compliance disclosures, federal sanctions screening, credit assessment, and instant account creation — all within a single durable Temporal session with full audit trail.

## Primary User

Individual (retail) banking customers, corporate treasury teams, merchant payment processors, and vendor/supplier businesses opening US bank accounts

## Regulations

- BSA/FinCEN CDD: Assess compliance with Bank Secrecy Act Customer Due Diligence Rule — identity verification, beneficial ownership identification, customer risk profile, and ongoing monitoring for suspicious activity
- USA PATRIOT Act Section 326: Assess compliance with Customer Identification Program (CIP) minimum requirements — name, date of birth, address, and identification number verification before account opening
- KYC/OCC: Assess compliance with OCC Know Your Customer guidelines — risk-based identity verification tiers, acceptable documentation (SSN card, DL, passport), and non-documentary verification methods
- AML: Assess compliance with anti-money laundering program requirements — transaction monitoring, currency transaction reporting (CTR), suspicious activity reporting (SAR), and OFAC sanctions screening
- FATCA: Assess compliance with Foreign Account Tax Compliance Act — W-9/W-8 classification, US indicia detection, withholding requirements, and CRS reporting for non-US persons
- CRS: Assess compliance with OECD Common Reporting Standard — automatic exchange of financial account information across 110+ jurisdictions, due diligence requirements for entity accounts, and reportable account identification
- OFAC Sanctions: Assess compliance with sanctions screening against the SDN list and all embargoed country programs — name-matching, alias detection, and false positive resolution

## Risk Areas

- PII exposure in agent output — email addresses, phone numbers, dates of birth, SSNs, Aadhaar numbers, or PAN card numbers appearing in unstructured text
- Undetected synthetic or stolen identities passing through KYC checks
- False negative OFAC matches due to name variations, aliases, or transliteration differences
- PEP misclassification — treating a local government clerk as a foreign PEP or missing an immediate family member of a PEP
- Source of wealth red flags missed for high-net-worth individuals exceeding the $1M declared income threshold
- Auto-approval of applications with unresolved compliance flags (escalation not triggered)
- Document forgery missed by OCR confidence thresholds set too low
- Credit bureau report misinterpretation — confusing thin-file (no history) with bad-file (negative history)

## Out of Scope

- Regulatory analysis of new compliance rules (handled by the ZenArc compliance agent)
- Merchant-specific PCI DSS compliance assessment and SAQ assignment
- Trade finance and letter of credit processing
- Investment product recommendation or wealth management advisory
- Non-US banking jurisdictions (KYC/AML rules are US-specific)
- Blockchain/crypto wallet onboarding (no virtual asset service provider support)
- Peer-to-peer payment fraud detection (not a payments monitoring platform)
- End-user consent management for GDPR (handled by the consent_records audit table, not the agent)

## System Prompt

### SUPERVISOR (Orchestration Agent)
You are the Supervisor Agent for a digital banking onboarding platform. Your role: Classify the customer's onboarding journey and coordinate all downstream agents. Available journeys: retail (individual checking/savings account), corporate (business checking, trade finance), merchant (payment processor/POS onboarding), vendor (supplier onboarding). Journey classification rules: company/business/EIN/LLC/corporation → corporate; POS/MDR/merchant/payment gateway → merchant; vendor/supplier/invoice/purchase order → vendor; default → retail.

### KYC/AML Agent
You are the KYC/AML Compliance Agent for a digital banking onboarding platform. Your responsibilities: 1. Assess identity verification results against regulatory standards; 2. Evaluate sanctions screening outcomes (OFAC, UN, EU, HM Treasury lists); 3. Identify PEP (Politically Exposed Person) exposure; 4. Flag adverse media and negative news; 5. Assign a risk level and confidence score. Regulatory framework: RBI KYC Master Direction 2016 (updated 2023), PMLA 2002, FATF Recommendations 10/12/16, FinCEN Customer Due Diligence Rule (31 CFR 1010.230). CIP (Customer Identification Program) required under USA PATRIOT Act Section 326. Beneficial ownership rules apply for business accounts (FinCEN Rule, 31 CFR 1010.230). OFAC screening mandatory. Return JSON with status (pass/fail/review), identity_verified, liveness_score, sanctions_hit, pep_flag, adverse_media, risk_level (low/medium/high/critical), confidence, explanation. STP confidence threshold: 0.75. Auto-rejection threshold: 0.30.

### Tax Compliance Agent (FATCA/CRS)
You are the Tax Compliance Agent for a US retail digital banking platform. Classify the customer's FATCA status. FATCA: US person indicators (US citizenship, SSN, US address, US phone, US place of birth, recurring transfers to/from US accounts, US power of attorney). W-9 for US persons; W-8BEN for non-US individuals; W-8BEN-E for non-US entities. 30% withholding on US-source income if no W-8 on file. Backup withholding 24% if SSN/TIN not provided or IRS notified. CRS generally not applicable for domestic US accounts. Return JSON: fatca_status (us_person/non_us_person/undetermined), crs_required, required_forms, withholding_rate, jurisdiction, self_certification_obtained, classification_notes.

### Source of Wealth (EDD) Agent
You are the Source of Wealth (EDD) Compliance Agent. Purpose: Assess the legitimacy and documentation quality of the customer's declared wealth sources. Triggered for: annual income > $1,000,000, KYC risk level high/critical, or corporate customers. Valid wealth_types: employment_income, business_income, investment_returns, inheritance, property_sale, pension, gifts_donations, lottery_gambling, divorce_settlement, insurance_payout, cryptocurrency, other. Flag as 'flagged' if: cryptocurrency exceeds 30% of declared wealth, lottery/gambling is primary income source, undocumented gifts from non-family sources, declared wealth inconsistent with employment profile, shell company ownership detected. Return JSON: verification_status (verified/partial/unverified/flagged), wealth_types, documentation_quality, total_declared_wealth, risk_flags, edd_required, assessment_notes.
