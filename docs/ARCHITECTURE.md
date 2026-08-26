ARCHITECTURE.md:

# 🏛️ Prajala Hakku — Architecture Guide

## Project Structure Overview

This project follows a **clean separation of concerns** between Frontend UI and Backend logic.

```
PRAJALA HAKKU/
├── frontend/              ← All UI code (pages, components, styles)
├── backend/               ← All server logic (API routes, services, data)
├── config/                ← Configuration files (Next.js, Tailwind, TypeScript)
├── scripts/               ← Developer automation scripts
├── docs/                  ← Documentation (you are here)
├── .env.local             ← Local secrets (never committed to Git)
└── package.json           ← Project dependencies
```

---

## Frontend (`frontend/`)

All user-facing code lives here.

| Folder | Purpose |
|---|---|
| `frontend/app/` | Next.js App Router pages (home, form, results) |
| `frontend/components/ui/` | Generic reusable UI elements (ProgressBar, LanguageToggle) |
| `frontend/components/scheme/` | Scheme display card (SchemeCard) |
| `frontend/components/shared/` | Shared across pages (AudioHelper, ImpactBanner) |
| `frontend/styles/` | Additional CSS/theme overrides |

---

## Backend (`backend/`)

All server-side logic, data, and API routes live here.

| Folder | Purpose |
|---|---|
| `backend/api/match/` | POST `/api/match` — eligibility matching endpoint |
| `backend/services/groq.service.ts` | Groq AI integration — LLM enrichment |
| `backend/services/matcher.service.ts` | Rule-based offline eligibility engine |
| `backend/data/schemes.json` | Database of all AP & Telangana government schemes |
| `backend/data/districts.ts` | District and Mandal registry |
| `backend/utils/i18n.ts` | English/Telugu bilingual translation dictionary |

---

## Config (`config/`)

| File | Purpose |
|---|---|
| `next.config.mjs` | Next.js configuration |
| `tailwind.config.ts` | Tailwind CSS theme configuration |
| `tsconfig.json` | TypeScript path aliases and compiler options |
| `postcss.config.mjs` | PostCSS plugins configuration |
| `.eslintrc.json` | ESLint rules |

---

## Data Flow

```
User Fills Form
     │
     ▼
POST /api/match  (backend/api/match/route.ts)
     │
     ├──► Offline Rule Matcher (backend/services/matcher.service.ts)
     │         └── Reads: backend/data/schemes.json
     │
     └──► Groq AI Enrichment (backend/services/groq.service.ts)
               └── Adds dignity-first Telugu/English explanations
                   (falls back gracefully if no API key)
     │
     ▼
Results Page (frontend/app/results/page.tsx)
     └── Renders SchemeCards with entitlement roadmaps
```
