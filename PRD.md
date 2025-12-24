## PRD: “LearnType” (Working Title) — Bilingual Learning-Style Quiz Web App (KR/EN)

### 1) Product Summary

**Purpose:** A lightweight web app that lets users take a short quiz (under 5 minutes) and receive a “learner type” result based on a selected model: **VARK**, **Kolb**, or **Gardner Multiple Intelligences**.
**Primary monetization:** Google AdSense with (a) **bottom-of-screen banner** and (b) a **full-screen ad shown before the result** using AdSense **vignette ads** (full-screen ads between page loads). ([Google Help][1])

**Core constraint:** Each quiz must reliably complete within **< 5 minutes** on mobile.

---

### 2) Goals and Success Metrics

**Business goals**

* Monetize via AdSense without degrading UX beyond acceptable levels.
* Grow organic traffic via SEO-friendly landing pages per model.

**User goals**

* Complete quiz quickly.
* Understand result and get actionable study tips.
* Switch languages (Korean/English) easily.

**Success metrics (MVP)**

* Quiz completion rate: ≥ 65%
* Result view rate: ≥ 60% (after pre-result ad)
* Return rate (7-day): ≥ 10%
* Ad viewability (banner): target ≥ 70% (depends on traffic/device mix)
* Time-to-complete: median 2–4 minutes

---

### 3) Target Users / Personas

1. **Students (middle/high/college)** who want better study methods quickly.
2. **Working professionals** doing upskilling and wanting learning recommendations.
3. **Parents/teachers** seeking quick insight into how someone learns.

---

### 4) Scope

#### In scope (MVP)

* Model selection (VARK / Kolb / Gardner)
* 1 quiz per model (each < 5 minutes)
* Results page with:

  * primary type (and secondary if relevant)
  * traits + study tips
  * recommended content formats (video/audio/text/hands-on etc.)
* Bilingual UI: Korean + English (toggle + auto-detect)
* AdSense integration:

  * Bottom banner/anchor
  * Full-screen pre-result ad (vignette via Auto Ads between page loads) ([Google Help][1])
* Basic analytics events (GA4)

#### Out of scope (MVP)

* Accounts/login, saving history across devices
* Paid subscription / ad-free tier
* Deep personalization, AI tutor, or content library
* Official/licensed instruments (this app uses short-form, adapted quizzes)

---

### 5) Key UX Flows

#### Flow A: Take a quiz and see result

1. **Home** → pick language (or auto) → choose model card
2. **Model intro** (what it measures, time estimate, disclaimer) → Start
3. **Quiz** (1 question per screen, progress bar, back button)
4. **Submit**
5. **Interstitial step:** navigate to `/result` (new page load) so AdSense **vignette** can display “between page loads.” ([Google Help][1])
6. **Result page** → show learner type + tips + share button

#### Flow B: Switch model

* Results page → “Try another model” → model selection

---

### 6) Functional Requirements

#### 6.1 Model Selection

* Display 3 cards with:

  * Model name (KR/EN)
  * 1-line description
  * estimated time (e.g., “~3 minutes”)
* User can switch language at any time; selection persists.

#### 6.2 Quiz Engine (Common)

* Question types:

  * Single-select (radio)
  * Likert scale (1–5) for Gardner
* UX:

  * Mobile-first, 1 question per screen
  * Progress indicator (e.g., “7/16”)
  * Prevent submission unless all answered
  * “Back” allowed; edits permitted
  * Completion time target: 2–4 minutes typical
* Accessibility:

  * Keyboard navigation
  * Minimum tap targets
  * Screen reader labels

#### 6.3 Results

* Must include:

  * **Primary result** (e.g., Visual, Diverger, Linguistic)
  * **Confidence / strength indicator** (e.g., “Strong / Moderate / Mixed”)
  * 3–6 practical study tips
  * Suggested formats/tools
  * Short disclaimer: educational self-reflection, not diagnostic
* Provide “Try again” and “Try another model”

---

### 7) Model-Specific Content & Scoring

> Note: Because each quiz must be under 5 minutes, these are **short-form** approximations, not the official long instruments.

#### 7.1 VARK (Sensory modality)

**Format:** 12–16 questions, single-select, 4 options each (V/A/R/K).
**Time:** ~2–3 minutes.

**Scoring:**

* Each answer increments its modality by +1.
* Result:

  * Highest score = primary
  * If tie within 1 point across top 2: label “Multimodal (V+K)” etc.
* Output includes tips aligned to each modality.

**Result content examples**

* Visual: charts/diagrams, color coding
* Auditory: discussions, listen/record, explain aloud
* Reading/Writing: rewrite notes, outlines, definitions
* Kinesthetic: practice, simulations, movement breaks

#### 7.2 Kolb (Experiential learning process)

**Format (MVP short-form):** 12 questions, single-select among 4 options mapped to:

* Concrete Experience (CE)
* Reflective Observation (RO)
* Abstract Conceptualization (AC)
* Active Experimentation (AE)

**Time:** ~3 minutes.

**Scoring and mapping:**

* Compute CE, RO, AC, AE totals
* Derive style via quadrant:

  * **Diverger** = CE + RO
  * **Assimilator** = AC + RO
  * **Converger** = AC + AE
  * **Accommodator** = CE + AE

**Result content:** Traits + recommended learning loop steps (watch → think → do → reflect).

#### 7.3 Gardner Multiple Intelligences

**Included intelligences (per your list):**

* Logical-Mathematical
* Linguistic
* Spatial
* Musical
* Bodily-Kinesthetic
* Interpersonal
* Intrapersonal

**Format:** 21–28 statements, Likert 1–5 (“Not me” → “Very me”)

* Recommended: **21 items** (3 per intelligence) to keep time < 5 minutes.

**Time:** ~4–5 minutes.

**Scoring:**

* Average score per intelligence
* Show top 2 as primary strengths (+ optional 3rd if close)
* Provide tailored study strategies per intelligence (e.g., musical = rhythm/mnemonics)

---

### 8) Localization Requirements (Korean + English)

**Supported languages:** `ko-KR`, `en-US` (expandable later).
**Language selection logic (priority):**

1. User toggle setting (stored)
2. Browser locale detection
3. Default Korean (given target market)

**UI content:** All UI strings + model explanations + results must be localized, not machine-only.
**Examples (key CTAs):**

* Start quiz: 시작하기 / Start
* Next: 다음 / Next
* Back: 이전 / Back
* See results: 결과 보기 / See results
* Try another model: 다른 모델 해보기 / Try another model

---

### 9) Advertising Requirements (Google AdSense)

#### 9.1 Bottom banner on all quiz pages

* Implement as:

  * AdSense **anchor** ad (Auto ads overlay format) set to **bottom** for mobile, OR
  * A reserved bottom container with a responsive unit (desktop/tablet), ensuring it does not cover navigation buttons.
* AdSense describes anchor ads as sticking to top/bottom and being dismissible. ([Google Help][2])

**UX constraints**

* Reserve layout space so buttons are not overlapped.
* Avoid accidental clicks (keep space between interactive controls and ad area). ([Google Help][3])

#### 9.2 Full-screen ad before result

**Requirement interpretation:** “show a full-screen advertisement before result is given.”

**AdSense-safe implementation approach (recommended)**

* Use AdSense **vignette ads**, which are full-screen ads displayed **between page loads** and can be skipped. ([Google Help][1])
* Enforce navigation from quiz completion page to a separate results route (e.g., `/result`) to create a page-load transition where vignette can trigger.

**Important policy note**

* Google advises: “Please don't place content ads on interstitial pages…” ([Google Help][3])
  Therefore, do **not** build a custom “interstitial result gate page” that is primarily an ad with AdSense content units. Prefer vignette (Auto ads) or other Google-approved transitions.

**Frequency**

* Configure vignette frequency conservatively for early MVP (e.g., several minutes) to avoid churn; adjust using experimentation later.

---

### 10) Analytics (GA4) — Event Tracking

Track:

* `language_set` (ko/en)
* `model_selected` (vark/kolb/gardner)
* `quiz_started`
* `question_answered` (optional sampling to reduce volume)
* `quiz_completed` (with duration, device type)
* `result_viewed`
* `share_clicked`
* `try_another_model_clicked`
* Ad metrics handled mainly by AdSense; optionally track “result page loaded” as proxy.

---

### 11) Content Requirements

* Provide short, high-clarity question copy in both languages
* Avoid culturally-specific idioms that don’t translate
* Results should be written at approximately middle-school reading level for broad accessibility
* Add disclaimer:

  * KR: “이 결과는 자기 이해를 돕기 위한 참고용입니다. 진단 목적이 아닙니다.”
  * EN: “This result is for self-reflection and learning guidance, not a diagnosis.”

---

### 12) Non-Functional Requirements

* **Performance:** LCP < 2.5s on mobile for main pages (excluding ad variability)
* **Mobile-first responsive design**
* **Accessibility:** WCAG 2.1 AA target (practical MVP subset acceptable)
* **Privacy & compliance:**

  * Privacy Policy / Terms pages (required for AdSense approval in practice)
  * Cookie/consent approach depending on traffic regions (plan for scalability)
* **SEO:** Separate indexable landing pages:

  * `/vark`, `/kolb`, `/gardner` with localized metadata

---

### 13) Recommended Technical Approach (Implementation-Ready)

**Frontend:** Next.js (or equivalent) with i18n routing (`/ko/...`, `/en/...`).
**Quiz state:** client-side store; optionally persist to `localStorage` for refresh recovery.
**Results generation:** client-side deterministic scoring (no backend required for MVP).
**Ads:**

* AdSense script globally
* Auto ads enabled for vignette + anchor (configured in AdSense UI) ([Google Help][1])
* Ensure results are on a distinct route transition to allow vignette triggering.

---

### 14) Risks & Mitigations

1. **Ad policy / UX risk**

   * Risk: “forced” full-screen ads harm completion or violate guidance if implemented incorrectly.
   * Mitigation: Use AdSense vignette (between page loads) rather than custom interstitial ad pages; avoid placing content ads on interstitial pages. ([Google Help][3])

2. **Scientific credibility risk**

   * Risk: Learning styles are debated; users may interpret as definitive.
   * Mitigation: Add clear disclaimer + present as “preferences/strengths,” provide practical tips regardless.

3. **Localization quality**

   * Risk: Poor translation reduces trust.
   * Mitigation: Human-reviewed KR/EN strings for questions and result copy.

---
