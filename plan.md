## 1) Scrum Setup

### Team Roles

* **Product Owner (PO):** owns scope, prioritization, acceptance.
* **Scrum Master (SM):** removes blockers, enforces Scrum cadence (can be same person as PO in a small team).
* **Dev Team:**

  * Frontend/Full-stack engineer (primary)
  * Optional: QA (part-time), Designer (part-time), Copy reviewer (KR/EN)

### Sprint Cadence

* **Sprint length:** 1 week (recommended for fast iteration) or 2 weeks (if part-time).
  Below assumes **1-week sprints** for speed (4 sprints total).

### Ceremonies (weekly)

* **Sprint Planning (60–90 min)**
* **Daily Standup (10–15 min)**
* **Backlog Refinement (30–45 min mid-sprint)**
* **Sprint Review/Demo (30–45 min)**
* **Retrospective (30 min)**

### Artifacts

* Product Backlog (prioritized)
* Sprint Backlog
* Increment (deployable build)
* Definition of Ready / Done

---

## 2) Delivery Strategy (Start → Finish)

### Release Milestones

1. **MVP Alpha (internal):** quiz flow works, scoring works, bilingual works
2. **Beta (soft launch):** ads + analytics + policy pages + SEO basics
3. **v1 Launch:** stability, UX polish, monitoring, small experiments

### Environments

* **Local:** dev
* **Staging:** preview URL for PO review
* **Production:** public domain

### Core Technical Workstreams

* Product UX + i18n
* Quiz engine + scoring
* Result rendering + share
* AdSense (bottom banner + vignette on result transition)
* Analytics (GA4) + compliance pages
* SEO + performance + QA

---

## 3) Product Backlog (Epics → User Stories)

### EPIC A — Foundations & Project Setup

**A1. Repo + Framework Setup**

* Story: As a developer, I can run the app locally and deploy to staging/production.
* Acceptance:

  * `npm install && npm run dev` works
  * staging auto-deploy on main branch
  * production deploy is manual/controlled
* Tasks:

  * Next.js (or equivalent), TypeScript, lint/format
  * CI checks
  * environment variables

**A2. Routing + i18n**

* Story: As a user, I can toggle Korean/English and the app remembers my choice.
* Acceptance:

  * language toggle on all pages
  * persistence via localStorage/cookie
  * browser locale default

---

### EPIC B — UX Screens & Navigation

**B1. Home + Model Selection**

* Story: As a user, I can select a model (VARK/Kolb/Gardner) and see time estimate.
* Acceptance:

  * model cards with bilingual text
  * click leads to model intro screen

**B2. Model Intro**

* Story: As a user, I see what the quiz measures and can start.
* Acceptance:

  * time estimate displayed
  * disclaimer displayed
  * start button to quiz

---

### EPIC C — Quiz Engine

**C1. Quiz Runner**

* Story: As a user, I answer one question per screen with progress.
* Acceptance:

  * next/back works
  * progress shown (e.g., 7/16)
  * cannot submit with missing answers
  * mobile-first layout

**C2. Question Types**

* Single-select (radio) for VARK/Kolb
* Likert (1–5) for Gardner
* Acceptance: both render correctly and record answers

**C3. Timer & “<5 minutes” design**

* Story: As PO, I can ensure quizzes are short.
* Acceptance:

  * VARK 16, Kolb 12, Gardner 21 shown
  * estimated time display is present

---

### EPIC D — Scoring + Results

**D1. Scoring Engines**

* VARK: compute V/A/R/K, multimodal, balanced rules
* Kolb: CE/RO/AC/AE → quadrants + mixed
* Gardner: averages by intelligence, Top2/Top3 rules
* Acceptance: deterministic outputs match rules

**D2. Results UI**

* Story: As a user, I see my result type with traits, tips, formats (KR/EN).
* Acceptance:

  * sections: Summary, Traits, Study Tips, Recommended Formats
  * try another model button
  * restart button

**D3. Share**

* Story: As a user, I can share my result.
* Acceptance:

  * share button (Web Share API or copy link)
  * share text is bilingual based on locale

---

### EPIC E — Ads (AdSense)

**E1. Bottom Banner**

* Story: As a business owner, I show a bottom-of-screen banner without blocking navigation.
* Acceptance:

  * banner/anchor appears on main flows
  * controls remain accessible
  * responsive behavior verified on mobile

**E2. Full-screen ad before result**

* Story: As a business owner, a full-screen ad can appear before showing results.
* Acceptance:

  * result is a **separate route/page load** (enables vignette behavior)
  * no “fake interstitial page” with a content ad unit
  * user still reaches results reliably

---

### EPIC F — Analytics & Compliance

**F1. GA4 Events**

* model_selected, quiz_started, quiz_completed(duration), result_viewed, share_clicked
* Acceptance: events visible in DebugView (staging)

**F2. Legal Pages**

* Privacy Policy, Terms, Contact
* Acceptance: linked from footer, bilingual pages available

**F3. Consent/Privacy Controls (MVP)**

* Basic cookie notice if required by target regions (configurable)
* Acceptance: can disable non-essential analytics if implementing consent mode

---

### EPIC G — Quality, Performance, SEO

**G1. QA Checklist**

* Cross-browser mobile/desktop verification
* Acceptance: no blocking bugs in core flow

**G2. Performance**

* Basic optimizations: code splitting, minimal blocking scripts
* Acceptance: page loads acceptable on mobile; ads don’t break layout

**G3. SEO**

* Story: Users can discover each model via search.
* Acceptance:

  * dedicated pages: /vark /kolb /gardner (localized titles/metadata)
  * OpenGraph tags for sharing

---

## 4) Sprint Plan (1-week sprints, 4 sprints)

### Sprint 0 (Optional, 1–2 days): Product/Design Prep

**Goal:** Remove ambiguity before coding.

* Lock information architecture (pages)
* Confirm scoring rules (already done)
* Confirm question bank + results JSON (already done)
* Create basic wireframe layout

**Deliverable:** clickable outline + approved JSON contract (IDs, schemas)

---

### Sprint 1: Foundations + Core UX Skeleton

**Sprint Goal:** User can navigate and start a quiz in both languages.
**Backlog Items**

* A1 Repo/framework/CI/deploy
* A2 i18n routing + language toggle + persistence
* B1 Home + model selection
* B2 Model intro pages (3)
* Base UI components (header/footer, layout, section components)

**Demo Criteria**

* Staging URL: user can select model, switch language, start quiz (even if questions are placeholder)

---

### Sprint 2: Quiz Engine + VARK End-to-End

**Sprint Goal:** First full model works (VARK) including scoring and results.
**Backlog Items**

* C1 Quiz runner (one question per screen, progress, back/next)
* C2 Single-select support
* D1 VARK scoring + multimodal/balanced logic
* D2 Results UI rendering using results JSON (KR/EN)
* Add share button (basic copy link)

**Demo Criteria**

* VARK quiz works from start to results with bilingual copy and correct scoring logic

---

### Sprint 3: Kolb + Gardner + Analytics

**Sprint Goal:** All three models function; analytics available.
**Backlog Items**

* Add Kolb question set + scoring + result rendering
* Add Gardner Likert UI + scoring (top2/top3)
* F1 GA4 events + test in DebugView
* G1 QA pass on all flows (functional)
* Improve share metadata (basic OG tags)

**Demo Criteria**

* All quizzes complete <5 minutes and produce correct results (KR/EN)
* Analytics events fire correctly

---

### Sprint 4: Ads + Compliance + SEO + Launch Hardening

**Sprint Goal:** Monetization and launch readiness.
**Backlog Items**

* E1 bottom banner/anchor integration and layout-safe placement
* E2 pre-result full-screen ad via route transition strategy (vignette-ready)
* F2 Privacy/Terms/Contact bilingual pages + footer links
* G2 performance pass (reduce CLS; ensure ads don’t overlap)
* G3 SEO landing pages (/vark /kolb /gardner) + metadata
* Final QA (mobile Safari/Chrome, desktop)
* Production release checklist

**Demo Criteria**

* Ads present and do not break UX
* Policies live
* Production release candidate approved

---

## 5) Definition of Ready (DoR)

A backlog item is “Ready” when:

* User story written with acceptance criteria
* Copy assets provided (KR/EN) or explicitly “placeholder ok”
* Tracking requirement specified (if applicable)
* Dependencies identified (e.g., AdSense account approval)

---

## 6) Definition of Done (DoD)

A story is “Done” when:

* Implemented and merged to main
* Acceptance criteria met on staging
* Basic tests pass (unit tests where practical; at minimum lint/build)
* No critical UI break on mobile
* Analytics events (if part of story) validated
* Copy is correct in both languages (or explicitly accepted as draft)

---

## 7) Risks & Mitigations (Practical)

1. **AdSense approval / ad serving delays**

   * Mitigation: ship without ads initially (feature-flag), add once approved
2. **Ads harming UX (overlap, CLS)**

   * Mitigation: reserve space for bottom UI; test smallest devices first
3. **Localization quality**

   * Mitigation: quick KR/EN review pass before launch
4. **Learning-style controversy**

   * Mitigation: disclaimer + framing as “preferences/strengths,” not diagnosis

---

## 8) Release Checklist (Production)

* Domain + SSL
* GA4 property wired to production
* Privacy/Terms pages accessible
* AdSense scripts only on production (or environment-controlled)
* 404/500 pages
* Basic monitoring (uptime, error logging if available)
* Smoke test: VARK/Kolb/Gardner full flows

---
