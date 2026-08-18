/* ZenLabs Hub — application catalog data + per-app action buttons.
 *
 * 1. NEW_APPS adds the missed applications (business frontends, static web
 *    apps, platform UIs) to the grid.
 * 2. Every tile (existing + new) gets an actions row:
 *    Application (open the app), Video, PPT (one-pagers), Pitch Deck (pptx decks).
 * 3. Collateral URLs come from LINKS below — buttons are disabled until a URL
 *    is provided.
 * 4. Static Web Apps get a "Static App" badge.
 */
(function () {
  'use strict';

  /* Per-app collateral URLs: ppt (one-pagers), pptx (pitch decks), video.
     Keys match the tile id — the first subdomain label of the app URL
     (existing tiles) or the `id` field in NEW_APPS. */
  var LINKS = {
    'digital-onboarding': {
      ppt: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7B7B788AA1-BC34-4E3C-B1D3-E50D28A2B32E%7D&file=DigitalOnboarding_RetailBank_OnePage.pptx&action=edit&mobileredirect=true' }],
      pptx: [
        { label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7BA0287734-B79A-410F-A65F-2FE39A691DC1%7D&file=dig-onboard-deck-sl.pptx&action=edit&mobileredirect=true' },
      ],
      video: [{ label: '', url: 'https://zensar-my.sharepoint.com/personal/nikhil_bajaj_zensar_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fnikhil%5Fbajaj%5Fzensar%5Fcom%2FDocuments%2FMicrosoft%20Teams%20Chat%20Files%2FRetail%5FOnboarding%5FUpdated%201%2Emp4&ct=1787051186586&or=EXCEL%2DWEB%2EBODY%2ENT&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E5d344505%2D0697%2D4b9a%2Db10a%2Dd7f25fc0966d' }],
    },
    'merchant-onboard': {
      ppt: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/doc2.aspx?sourcedoc=%7B40FF3502-527B-4303-951F-0C50551E444E%7D&file=DigitalOnboarding_Merchant_OnePage.pptx&action=edit&mobileredirect=true' }],
      pptx: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7B4E419CC8-C593-4444-806B-AE9B8C48FFF0%7D&file=Merchant_Onboarding_Agent_Sales_Deck_ISG_Version.pptx&action=edit&mobileredirect=true' }],
      video: [{ label: '', url: 'https://zensar-my.sharepoint.com/personal/nikhil_bajaj_zensar_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fnikhil%5Fbajaj%5Fzensar%5Fcom%2FDocuments%2FMicrosoft%20Teams%20Chat%20Files%2FMerchant%5FOnboarding%201%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E340e6b49%2D8267%2D4c85%2D8f69%2D8a62855d0429&ct=1786960197603&or=Teams%2DHL&ga=1&LOF=1' }],
    },
    'zaf-idp': {
      ppt: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/t/ADS-MFGDerivco-AgileCoP/IQBnFgi1e6o7TLobspgKkRM6Af7POEXyQlesTvJnLB7AfIg?e=1wF3ln' }],
      pptx: [
        { label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7BDE938C03-0EDF-439B-9DEF-63BB8C265CDD%7D&file=IDP%20-%20BFSI%20Operations.pptx&action=edit&mobileredirect=true' },
      ],
    },
    'payment-orchestrator': {
      ppt: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/t/ADS-MFGDerivco-AgileCoP/IQA6hLbEp2R_RLVvRbeIc2P3AZydu5u_v5MXtiNxkrPuHZA?e=L7eO8C' }],
      pptx: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7B88E018B6-1B2D-4B83-982B-BB5220B5D6B9%7D&file=Zensar_Payments%20Simplification.pptx&action=edit&mobileredirect=true' }],
      video: [{ label: '', url: 'https://zensar-my.sharepoint.com/personal/nikhil_bajaj_zensar_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fnikhil%5Fbajaj%5Fzensar%5Fcom%2FDocuments%2FMicrosoft%20Teams%20Chat%20Files%2FPay%5FOrchestrator%5FV2%201%2Emp4&ct=1787051364517&or=EXCEL%2DWEB%2EBODY%2ENT&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E6d1f4389%2Df405%2D4c5f%2Db7ba%2Db23c27c9e225' }],
    },
    'zenarc': {
      ppt: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7B420959B7-DEAE-4AEB-B887-416B2E9DE616%7D&file=ZenARC_OnePage.pptx&action=edit&mobileredirect=true' }],
      video: [{ label: '', url: 'https://zensar-my.sharepoint.com/personal/nikhil_bajaj_zensar_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fnikhil%5Fbajaj%5Fzensar%5Fcom%2FDocuments%2FMicrosoft%20Teams%20Chat%20Files%2FZenarc%5FDemo%201%2Emp4&ct=1787051272414&or=EXCEL%2DWEB%2EBODY%2ENT&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Ec7e6c803%2D3b3a%2D4d73%2Db09f%2D23099782e107' }],
    },
    'unified-dash-ui': {
      video: [{ label: '', url: 'https://zensar-my.sharepoint.com/personal/nikhil_bajaj_zensar_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fnikhil%5Fbajaj%5Fzensar%5Fcom%2FDocuments%2FMicrosoft%20Teams%20Chat%20Files%2FAssure%5FAI%5FDemo%5F%2Emp4&ct=1787051299832&or=EXCEL%2DWEB%2EBODY%2ENT&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E4187c407%2Dc996%2D406b%2D8788%2Da23342c769a9' }],
    },
    'capmarkets-onboard': {
      ppt: [{ label: '', url: 'https://zensar-my.sharepoint.com/:p:/p/nikhil_bajaj/IQBbBL38PqG9R4b0Se5O95I1ATZ08MyyZIQ01FHfRrmyZtU?e=MDLX09&isSPOFile=1&ovuser=207c3e32-7115-4ed3-8a55-22f7edb77dc9%2Crajaraman.m%40zensar.com&wdExp=TEAMS-TREATMENT&web=1&clickparams=eyJBcHBOYW1lIjoiVGVhbXMtRGVza3RvcCIsIkFwcFZlcnNpb24iOiI0OS8yNjA3MTYxNjAxNCJ9' }],
      pptx: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7B2A8F1373-7C46-48B1-8BAF-9F4DFE38873C%7D&file=Client_Servicing_Intelligence_Sales_Deck.pptx&action=edit&mobileredirect=true' }],
      video: [{ label: '', url: 'https://zensar-my.sharepoint.com/personal/nikhil_bajaj_zensar_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fnikhil%5Fbajaj%5Fzensar%5Fcom%2FDocuments%2FMicrosoft%20Teams%20Chat%20Files%2Fcap_market_short_video1%201%2Emp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D' }],
    },
    'corpact': {
      pptx: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7B065AEB97-7E34-4588-8513-D007F9309936%7D&file=Corporate%20Actions%20Intelligence%20-%20Sales%20Deck.pptx&action=edit&mobileredirect=true' }],
      video: [{ label: '', url: 'https://zensar.sharepoint.com/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/stream.aspx?id=%2Fteams%2FADS%2DMFGDerivco%2DAgileCoP%2FShared%20Documents%2FBanking%20AI%20Demos%2FSales%20Collatorals%2FSales%2DDeck%20and%20Demo%2FCapitalMarket%2FCorporate%20Actions%20Events%20Interpretation%2FCorporate%20Actions%20Intelligence%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Ea2841c59%2D3629%2D445f%2Daca1%2D26b5e3ff9d64' }],
    },
    'iso-mapper': {
      ppt: [{ label: '', url: 'https://zensar-my.sharepoint.com/:p:/p/nikhil_bajaj/IQBp5pwRLAf3QKXoDbaouFH3AapKT_Zkh9YiY9EAZfH5wZ8?e=oggYSx&isSPOFile=1&ovuser=207c3e32-7115-4ed3-8a55-22f7edb77dc9%2Crajaraman.m%40zensar.com&wdExp=TEAMS-TREATMENT&web=1&clickparams=eyJBcHBOYW1lIjoiVGVhbXMtRGVza3RvcCIsIkFwcFZlcnNpb24iOiI0OS8yNjA3MTYxNjAxNCJ9' }],
      pptx: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7B073CB138-C796-41B2-9409-233F5BC981A4%7D&file=ISO20022_Agent_Sales_Deck.pptx&action=edit&mobileredirect=true' }],
      video: [{ label: '', url: 'https://zensar-my.sharepoint.com/personal/nikhil_bajaj_zensar_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fnikhil%5Fbajaj%5Fzensar%5Fcom%2FDocuments%2FMicrosoft%20Teams%20Chat%20Files%2FISO%5FWrapper%5FShort%5FDemo%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E742dedfe%2Dd441%2D44b4%2D89ff%2D254f9b73bab3&ct=1786960254891&or=Teams%2DHL&ga=1&LOF=1' }],
    },
    'zaf-csi': {
      pptx: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7B2A8F1373-7C46-48B1-8BAF-9F4DFE38873C%7D&file=Client_Servicing_Intelligence_Sales_Deck.pptx&action=edit&mobileredirect=true' }],
      video: [{ label: '', url: 'https://zensar.sharepoint.com/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/stream.aspx?id=%2Fteams%2FADS%2DMFGDerivco%2DAgileCoP%2FShared%20Documents%2FBanking%20AI%20Demos%2FSales%20Collatorals%2FSales%2DDeck%20and%20Demo%2FCapitalMarket%2FClient%20Services%20Intelligent%20Automation%2FClient%2DServicing%2DIntelligence%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Ee379cf9b%2Daa83%2D4f6e%2Dbb91%2D86da3dc43526' }],
    },
    'zaf-recon': {
      pptx: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7B04F17A02-9B9D-4190-AEA4-4A2A4E516D92%7D&file=Intelligent%20Trade%20Reconciliation%20-%20Sales%20Deck.pptx&action=edit&mobileredirect=true' }],
      video: [{ label: '', url: 'https://zensar.sharepoint.com/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/stream.aspx?id=%2Fteams%2FADS%2DMFGDerivco%2DAgileCoP%2FShared%20Documents%2FBanking%20AI%20Demos%2FSales%20Collatorals%2FSales%2DDeck%20and%20Demo%2FCapitalMarket%2FIntelligent%20Trade%20Recon%20Exception%20Management%2FIntelligent%20Trade%20Reconciliation%20%2D%20Video%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Ef54e29fd%2Df685%2D4992%2D9a77%2Dd0435b9f3230' }],
    },
    'ca-agentzoo-bfsi': {
      pptx: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7BB63CCD9B-6753-4ABC-BDEE-F15E0FC3A0EF%7D&file=BFSI_AI_Portfolio.pptx&action=edit&mobileredirect=true' }],
      video: [{ label: '', url: 'https://zensar-my.sharepoint.com/personal/nikhil_bajaj_zensar_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fnikhil%5Fbajaj%5Fzensar%5Fcom%2FDocuments%2FMicrosoft%20Teams%20Chat%20Files%2FBFSI%20Demo%20%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Ea68d80b8%2Dadd3%2D4083%2Da43c%2D96b5caf9c5ab&ct=1786960250540&or=Teams%2DHL&ga=1' }],
    },
    'ca-agentzoo-agent-builder': {
      video: [{ label: '', url: 'https://zensar.sharepoint.com/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/stream.aspx?id=%2Fteams%2FADS%2DMFGDerivco%2DAgileCoP%2FShared%20Documents%2FBanking%20AI%20Demos%2FSales%20Collatorals%2FSales%2DDeck%20and%20Demo%2FMaster%2FAgentMesh%2D%20Full%20Length%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Eb1501aa3%2D85aa%2D4a8c%2D96ad%2D6fe6ad4587a3' }],
      ppt: [{ label: '', url: 'https://zensar.sharepoint.com/teams/ADS-MFGDerivco-AgileCoP/Shared%20Documents/Forms/AllItems.aspx?id=%2Fteams%2FADS%2DMFGDerivco%2DAgileCoP%2FShared%20Documents%2FBanking%20AI%20Demos%2FSales%20Collatorals%2FSales%2DDeck%20and%20Demo%2FMaster%2FAgentMesh%2DBrochure%2Epdf&parent=%2Fteams%2FADS%2DMFGDerivco%2DAgileCoP%2FShared%20Documents%2FBanking%20AI%20Demos%2FSales%20Collatorals%2FSales%2DDeck%20and%20Demo%2FMaster' }],
      pptx: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7B413814FC-E4C3-4884-AD93-A9C366BAEF35%7D&file=Master_AgentMesh_V1.0.pptx&action=edit&mobileredirect=true' }],
    },
    'fraud-intent': {
      video: [{ label: '', url: 'https://zensar.sharepoint.com/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/stream.aspx?id=%2Fteams%2FADS%2DMFGDerivco%2DAgileCoP%2FShared%20Documents%2FBanking%20AI%20Demos%2FSales%20Collatorals%2FSales%2DDeck%20and%20Demo%2FInsurance%2FFraud%20Analytics%2FUC04%5FFraud%20Detection%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Ee4cf23e8%2Dd2f8%2D41cf%2D9595%2D945f1444e7ad' }],
      pptx: [{ label: '', url: 'https://zensar.sharepoint.com/:p:/r/teams/ADS-MFGDerivco-AgileCoP/_layouts/15/Doc.aspx?sourcedoc=%7B70D6831D-9415-4188-AE81-F63589731841%7D&file=UC04_Fraud%20Analytics.pptx&action=edit&mobileredirect=true' }],
    },
  };

  var NEW_APPS = [
    /* ── Business frontends (ACA) ─────────────────────────── */
    { id: 'corpact', title: 'Corporate Actions', kind: 'aca',
      url: 'https://zaf-corpact-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/',
      desc: 'Corporate-actions processing — event capture, entitlement calculation and election / notification workflows.',
      tags: ['Corp Actions', 'Operations', 'Banking'],
      accent: 'linear-gradient(135deg,#84cc16 0%,#4d7c0f 100%)', glow: 'rgba(132,204,22,.35)', text: '#4d7c0f', tagBg: '#f7fee7', tagText: '#4d7c0f',
      search: 'corporate actions event capture entitlement election notification' },

    { id: 'hyperlink-engine', title: 'Hyperlink Engine', kind: 'aca',
      url: 'https://hyperlink-engine-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/',
      desc: 'Cross-document hyperlink engine for regulatory submissions — detects, anchors and scores DOCX hyperlinks (eCTD / Dossplorer).',
      tags: ['Documents', 'Linking', 'RegTech'],
      accent: 'linear-gradient(135deg,#a855f7 0%,#7e22ce 100%)', glow: 'rgba(168,85,247,.35)', text: '#7e22ce', tagBg: '#faf5ff', tagText: '#7e22ce',
      search: 'hyperlink engine docx cross document linking ectd dossplorer regulatory' },

    { id: 'auto-pitch', title: 'Auto Pitch', kind: 'aca',
      url: 'https://auto-pitch-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/',
      desc: 'Automated pitch / deck generation — Playwright app exploration, AI user manual and sales pitch deck for any container app.',
      tags: ['Sales', 'Pitch Deck', 'AI'],
      accent: 'linear-gradient(135deg,#8b5cf6 0%,#6d28d9 100%)', glow: 'rgba(139,92,246,.35)', text: '#6d28d9', tagBg: '#f3e8ff', tagText: '#6d28d9',
      search: 'auto pitch deck generation sales enablement ai manual' },

    { id: 'cobol-intel', title: 'COBOL Intelligence', kind: 'aca',
      url: 'https://cobol-intel-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/',
      desc: 'COBOL code intelligence — legacy mainframe analysis and modernization understanding tooling.',
      tags: ['COBOL', 'Modernization', 'Legacy'],
      accent: 'linear-gradient(135deg,#f43f5e 0%,#9f1239 100%)', glow: 'rgba(244,63,94,.35)', text: '#9f1239', tagBg: '#fff1f2', tagText: '#9f1239',
      search: 'cobol code intelligence legacy mainframe modernization' },

    /* ── Static Web Apps (SWA) ────────────────────────────── */
    { id: 'abc-bank-portal', title: 'ABC Bank Portal', kind: 'swa',
      url: 'https://happy-mud-02a65430f.7.azurestaticapps.net/',
      desc: 'Demo retail-bank customer portal — "ABC Bank" reference brand for showcase and sales storyboards.',
      tags: ['Demo', 'Retail Bank', 'Portal'],
      accent: 'linear-gradient(135deg,#3b82f6 0%,#1d4ed8 100%)', glow: 'rgba(59,130,246,.35)', text: '#1d4ed8', tagBg: '#eff6ff', tagText: '#1d4ed8',
      search: 'abc bank portal demo retail customer' },

    { id: 'standardbank-ppb-bot', title: 'Standard Bank PPB Bot', kind: 'swa',
      url: 'https://brave-flower-04934c80f.7.azurestaticapps.net/',
      desc: 'Standard Bank Personal & Private Banking assistant chatbot — client-branded demo scenario.',
      tags: ['Chatbot', 'PPB', 'Demo'],
      accent: 'linear-gradient(135deg,#2563eb 0%,#1e3a8a 100%)', glow: 'rgba(37,99,235,.35)', text: '#1e3a8a', tagBg: '#eff6ff', tagText: '#1e3a8a',
      search: 'standard bank ppb assistant chatbot personal private banking' },

    { id: 'zaf-customer-360', title: 'ZAF Customer 360', kind: 'swa',
      url: 'https://delightful-bay-09b93cc0f.7.azurestaticapps.net/',
      desc: 'Customer 360 unified profile view — cross-product relationship data and banker-facing insights.',
      tags: ['Customer 360', 'Profiles', 'Banker'],
      accent: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', glow: 'rgba(14,165,233,.35)', text: '#0369a1', tagBg: '#f0f9ff', tagText: '#0369a1',
      search: 'customer 360 unified profile relationship banker' },

    { id: 'paycontrolus', title: 'PayControl US', kind: 'swa',
      url: 'https://happy-cliff-05115b20f.7.azurestaticapps.net/',
      desc: 'Payment-controls console (US) — limits, approvals and payment policy management.',
      tags: ['Payments', 'Controls', 'Approvals'],
      accent: 'linear-gradient(135deg,#06b6d4 0%,#0e7490 100%)', glow: 'rgba(6,182,212,.35)', text: '#0e7490', tagBg: '#ecfeff', tagText: '#0e7490',
      search: 'payment controls us limits approvals policy console' },

    { id: 'transactions', title: 'Transactions', kind: 'swa',
      url: 'https://jolly-flower-03022820f.4.azurestaticapps.net/',
      desc: 'Transaction browsing / viewer — ledger and statement UI for account activity.',
      tags: ['Transactions', 'Ledger', 'Viewer'],
      accent: 'linear-gradient(135deg,#10b981 0%,#047857 100%)', glow: 'rgba(16,185,129,.35)', text: '#047857', tagBg: '#ecfdf5', tagText: '#047857',
      search: 'transactions browsing viewer ledger statement' },

    { id: 'regcomply', title: 'RegComply', kind: 'swa',
      url: 'https://purple-flower-05fe16e0f.6.azurestaticapps.net/',
      desc: 'Regulatory-compliance app — rule and obligation tracking (original version).',
      tags: ['Compliance', 'Rules', 'Tracking'],
      accent: 'linear-gradient(135deg,#f59e0b 0%,#b45309 100%)', glow: 'rgba(245,158,11,.35)', text: '#b45309', tagBg: '#fffbeb', tagText: '#b45309',
      search: 'regcomply regulatory compliance rule obligation tracking' },

    { id: 'regcomply2', title: 'RegComply 2', kind: 'swa',
      url: 'https://red-desert-0887d540f.1.azurestaticapps.net/',
      desc: 'Regulatory-compliance app v2 — successor / redesign of RegComply.',
      tags: ['Compliance', 'Rules', 'v2'],
      accent: 'linear-gradient(135deg,#d97706 0%,#92400e 100%)', glow: 'rgba(217,119,6,.35)', text: '#92400e', tagBg: '#fffbeb', tagText: '#92400e',
      search: 'regcomply2 regulatory compliance v2 redesign' },

    { id: 'zenseai-ds', title: 'ZenseAI Data Science', kind: 'swa',
      url: 'https://brave-desert-02197010f.7.azurestaticapps.net/',
      desc: 'ZenseAI data-science capability showcase — branded microsite for marketing and enablement.',
      tags: ['Data Science', 'Showcase', 'ZenseAI'],
      accent: 'linear-gradient(135deg,#7c3aed 0%,#5b21b6 100%)', glow: 'rgba(124,58,237,.35)', text: '#5b21b6', tagBg: '#f5f3ff', tagText: '#5b21b6',
      search: 'zenseai data science capabilities showcase microsite' },

    { id: 'zaf-platform-capabilities', title: 'ZAF Platform Capabilities', kind: 'swa',
      url: 'https://kind-water-03262830f.7.azurestaticapps.net/',
      desc: 'Agent Foundry capability catalog — platform overview and landing showcase.',
      tags: ['Platform', 'Capabilities', 'Showcase'],
      accent: 'linear-gradient(135deg,#6366f1 0%,#4338ca 100%)', glow: 'rgba(99,102,241,.35)', text: '#4338ca', tagBg: '#f0f4ff', tagText: '#4338ca',
      search: 'platform capabilities agent foundry catalog overview' },

    { id: 'payflow-sdlc', title: 'PayFlow SDLC Demo', kind: 'swa',
      url: 'https://salmon-smoke-0b2f9810f.7.azurestaticapps.net/',
      desc: 'PayFlow SDLC demonstration — payment-flow and software-delivery-lifecycle story microsite.',
      tags: ['Payments', 'SDLC', 'Demo'],
      accent: 'linear-gradient(135deg,#14b8a6 0%,#0f766e 100%)', glow: 'rgba(20,184,166,.35)', text: '#0f766e', tagBg: '#f0fdfa', tagText: '#0f766e',
      search: 'payflow sdlc demo payment flow delivery lifecycle' },

    /* ── Platform & Observability UIs ─────────────────────── */
    { id: 'zaf-phoenix', title: 'ZAF Phoenix', kind: 'platform',
      url: 'https://zaf-phoenix.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/',
      desc: 'Arize Phoenix LLM tracing and evals — agent spans, experiment results, shared across onboarding apps.',
      tags: ['Observability', 'Tracing', 'Evals'],
      accent: 'linear-gradient(135deg,#64748b 0%,#334155 100%)', glow: 'rgba(100,116,139,.35)', text: '#334155', tagBg: '#f1f5f9', tagText: '#334155',
      search: 'phoenix arize llm tracing eval spans observability' },

    { id: 'temporal-ui', title: 'Temporal UI', kind: 'platform',
      url: 'https://temporal-ui.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/',
      desc: 'Temporal workflow web console — inspect, retry and manage workflow executions behind onboarding orchestrations.',
      tags: ['Temporal', 'Workflows', 'Ops'],
      accent: 'linear-gradient(135deg,#0f172a 0%,#334155 100%)', glow: 'rgba(15,23,42,.35)', text: '#334155', tagBg: '#f1f5f9', tagText: '#334155',
      search: 'temporal ui workflow console executions retry inspect' },

    { id: 'zenarc-kafka-ui', title: 'ZenArc Kafka UI', kind: 'platform',
      url: 'https://zenarc-kafka-ui.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/',
      desc: 'Kafka topic / consumer-group console for the ZenArc event pipeline — ops and debugging tool.',
      tags: ['Kafka', 'Events', 'Ops'],
      accent: 'linear-gradient(135deg,#52525b 0%,#18181b 100%)', glow: 'rgba(82,82,91,.35)', text: '#18181b', tagBg: '#f4f4f5', tagText: '#18181b',
      search: 'kafka ui topics consumer zenarc event pipeline ops' },

    { id: 'unified-dash-alpha', title: 'Unified Dash Alpha', kind: 'platform',
      url: 'https://unified-dash-ui-alpha.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/',
      desc: 'Alpha build of the unified operations dashboard — preview of the next UI, paired with Grafana + Prometheus.',
      tags: ['Dashboard', 'Alpha', 'Preview'],
      accent: 'linear-gradient(135deg,#ec4899 0%,#9d174d 100%)', glow: 'rgba(236,72,153,.35)', text: '#9d174d', tagBg: '#fdf2f8', tagText: '#9d174d',
      search: 'unified dashboard alpha preview operations' },

    { id: 'ca-platform-admin', title: 'CA Platform Admin', kind: 'platform',
      url: 'https://ca-platform-admin.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/',
      desc: 'Admin console for the Agentzoo CA platform — manage agents, services and gateways.',
      tags: ['Admin', 'Agentzoo', 'Platform'],
      accent: 'linear-gradient(135deg,#4f46e5 0%,#312e81 100%)', glow: 'rgba(79,70,229,.35)', text: '#312e81', tagBg: '#eef2ff', tagText: '#312e81',
      search: 'admin console agentzoo platform manage agents gateways' },

    { id: 'agentbuilder-ui-public', title: 'Agent Builder (Public)', kind: 'platform',
      url: 'https://agentbuilder-ui-public.blackbush-c43859ac.eastus2.azurecontainerapps.io/',
      desc: 'Low-code agent builder UI — public-facing entry point on the blackbush-c43859ac ACA environment.',
      tags: ['Agents', 'Builder', 'Low-code'],
      accent: 'linear-gradient(135deg,#22c55e 0%,#15803d 100%)', glow: 'rgba(34,197,94,.35)', text: '#15803d', tagBg: '#f0fdf4', tagText: '#15803d',
      search: 'agent builder low code public blackbush' },
  ];

  var ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';
  var APP_ICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="14" x="3" y="5" rx="2"/><path d="M3 10h18"/><path d="M7 15h2"/></svg>';

  function openUrl(url) { if (url) window.open(url, '_blank', 'noopener'); }

  function actionButton(cls, icon, label, enabled, url, tooltip) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = cls + (enabled ? '' : ' is-disabled');
    b.innerHTML = icon + '<span>' + label + '</span>';
    b.title = tooltip || label;
    if (enabled && url) {
      b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); openUrl(url); };
    } else {
      b.disabled = true;
      b.title = (tooltip || label) + ' — URL not configured yet';
    }
    return b;
  }

  var ARROW_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';
  var VIDEO_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/></svg>';
  var PPT_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/></svg>';
  var PITCH_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"/><path d="M12 21v-3"/><path d="M5.6 5.6 7.7 7.7"/><path d="M16.3 16.3l2.1 2.1"/><path d="M3 12h3"/><path d="M18 12h3"/></svg>';

  function addActionsRow(tile, url, id) {
    if (tile.querySelector('.tile-actions')) return;
    var links = LINKS[id] || {};
    var row = document.createElement('div');
    row.className = 'tile-actions';
    row.appendChild(actionButton('ta-btn ta-app', ARROW_ICON, 'Application', !!url, url));

    var kinds = [
      { key: 'video', cls: 'ta-video', icon: VIDEO_ICON, label: 'Video' },
      { key: 'ppt', cls: 'ta-ppt', icon: PPT_ICON, label: 'PPT' },
      { key: 'pptx', cls: 'ta-pitch', icon: PITCH_ICON, label: 'Pitch Deck' },
    ];
    kinds.forEach(function (kind) {
      var list = links[kind.key] || [];
      if (!list.length) {
        row.appendChild(actionButton('ta-btn ' + kind.cls, kind.icon, kind.label, false, null, kind.label));
        return;
      }
      list.forEach(function (item) {
        var label = item.label ? kind.label + ' · ' + item.label : kind.label;
        row.appendChild(actionButton('ta-btn ' + kind.cls, kind.icon, label, true, item.url));
      });
    });

    tile.appendChild(row);
  }

  function buildNewTile(app) {
    var tile = document.createElement('a');
    tile.className = 'tile';
    tile.href = app.url;
    tile.target = '_blank';
    tile.rel = 'noopener';
    tile.style.setProperty('--accent', app.accent);
    tile.style.setProperty('--accent-glow', app.glow);
    tile.style.setProperty('--accent-text', app.text);
    tile.style.setProperty('--tag-bg', app.tagBg);
    tile.style.setProperty('--tag-text', app.tagText);
    tile.setAttribute('data-search', app.search);

    var top = document.createElement('div');
    top.className = 'tile-top';
    var icon = document.createElement('div');
    icon.className = 'tile-icon';
    icon.innerHTML = APP_ICON;
    var arrow = document.createElement('span');
    arrow.className = 'tile-arrow';
    arrow.innerHTML = ARROW;
    top.appendChild(icon);
    top.appendChild(arrow);
    tile.appendChild(top);

    var body = document.createElement('div');
    body.className = 'tile-body';
    var title = document.createElement('div');
    title.className = 'tile-title';
    title.textContent = app.title;
    var desc = document.createElement('p');
    desc.className = 'tile-desc';
    desc.textContent = app.desc;
    var tags = document.createElement('div');
    tags.className = 'tile-tags';
    if (app.kind === 'swa') {
      var swaTag = document.createElement('span');
      swaTag.className = 'tag tag-swa';
      swaTag.textContent = 'Static App';
      tags.appendChild(swaTag);
    }
    if (app.kind === 'platform') {
      var platTag = document.createElement('span');
      platTag.className = 'tag tag-platform';
      platTag.textContent = 'Platform UI';
      tags.appendChild(platTag);
    }
    app.tags.forEach(function (t) {
      var tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = t;
      tags.appendChild(tag);
    });
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(tags);
    tile.appendChild(body);

    var footer = document.createElement('div');
    footer.className = 'tile-footer';
    var urlSpan = document.createElement('span');
    urlSpan.className = 'tile-url';
    urlSpan.textContent = app.url.replace(/^https?:\/\//, '');
    var open = document.createElement('span');
    open.className = 'tile-open';
    open.textContent = 'Open →';
    footer.appendChild(urlSpan);
    footer.appendChild(open);
    tile.appendChild(footer);

    return tile;
  }

  function render() {
    var grid = document.getElementById('grid');
    if (!grid) return;

    // 1. Actions row on existing tiles
    var tiles = Array.from(grid.querySelectorAll('.tile'));
    tiles.forEach(function (tile) {
      var url = tile.getAttribute('href') || '';
      var id = (((url.match(/^https?:\/\/([^.]+)\./) || [])[1] || '').replace(/-fe$/, ''));
      addActionsRow(tile, url, id);
    });

    // 2. Append new tiles
    NEW_APPS.forEach(function (app) {
      var tile = buildNewTile(app);
      tile.style.animationDelay = '0s';
      grid.appendChild(tile);
      addActionsRow(tile, app.url, app.id);
    });

    // 3. Refresh the count
    var countLabel = document.getElementById('countLabel');
    if (countLabel) {
      var total = grid.querySelectorAll('.tile').length;
      countLabel.textContent = total + ' applications';
    }
  }

  document.addEventListener('DOMContentLoaded', render);
})();
