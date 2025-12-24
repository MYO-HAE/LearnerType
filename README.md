# LearnType - Learning Style Quiz App

A bilingual (Korean/English) web application that helps users discover their learning style through three different models: VARK, Kolb, and Gardner Multiple Intelligences.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```text
├── app/                    # Next.js app router pages
│   ├── intro/             # Model introduction pages
│   ├── quiz/              # Quiz pages (Sprint 2)
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Header.tsx         # App header with language toggle
│   ├── Footer.tsx         # App footer
│   └── ModelCard.tsx      # Model selection card
├── contexts/              # React contexts
│   └── LocaleContext.tsx  # Language/locale management
├── lib/                   # Utilities
│   ├── i18n.ts           # Locale detection and management
│   └── translations.ts   # Translation strings
├── questionbank.md        # Quiz questions (source)
└── results.json          # Results data structure
```

## Features Implemented

### Sprint 1 ✅
- Next.js project setup with TypeScript
- Bilingual support (Korean/English) with language toggle
- Language persistence via localStorage
- Browser locale auto-detection
- Home page with model selection
- Model introduction pages (VARK, Kolb, Gardner)
- Base UI components (Header, Footer, Layout)

### Sprint 2 ✅
- Quiz engine with one question per screen
- Progress indicator (X/16 format)
- Back/Next navigation
- Single-select question type (radio buttons)
- VARK scoring engine with multimodal/balanced logic
- Results page with traits, study tips, and recommended formats
- Share functionality (Web Share API + clipboard fallback)
- Quiz progress persistence (localStorage)
- Complete VARK quiz flow (16 questions)

### Sprint 3 ✅
- Kolb quiz implementation (12 questions, single-select)
- Kolb scoring engine (CE/RO/AC/AE → quadrants)
- Kolb result page with mixed style support
- Gardner quiz implementation (21 questions, Likert 1-5 scale)
- Likert scale UI component
- Gardner scoring (top 2/3 intelligences by average)
- Gardner result page with primary/secondary strengths
- GA4 analytics integration (model_selected, quiz_started, quiz_completed, result_viewed, share_clicked)
- OpenGraph tags for social sharing
- All three quiz models fully functional

### Sprint 4 ✅
- AdSense Auto Ads integration (vignette and anchor ads)
- Bottom banner ad component with layout-safe placement
- Privacy Policy, Terms of Service, and Contact pages (bilingual)
- Footer links to policy pages
- SEO landing pages (/vark, /kolb, /gardner) with localized metadata
- Performance optimizations (preconnect, CLS reduction, ad spacing)
- All pages ready for production launch

## Production Setup

To enable AdSense, set the following environment variable:
```
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxx
```

To enable Google Analytics, set:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Development Plan

See `plan.md` for the complete 4-sprint development plan.

## License

Private project
