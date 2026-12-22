# Prajala Hakku (ప్రజల హక్కు) 🏛️
### AI-Powered Citizen Welfare Entitlement Navigator for Telangana & Andhra Pradesh

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![Groq AI](https://img.shields.io/badge/Groq_AI-Llama_3.3_70B-orange?style=flat)](https://groq.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

**Live website:** [prajalahakku.netlify.app](https://prajalahakku.netlify.app)

**Prajala Hakku** (Telugu for *"People's Right"*) is a dignity-first AI web application designed to bridge the awareness gap between eligible citizens and government welfare schemes in Telangana and Andhra Pradesh.

Instead of presenting welfare as charitable aid, Prajala Hakku frames every government scheme as a **hard-earned constitutional right and entitlement**.

---

## ✨ Key Features

- **🌐 Dual-Language Support (Bilingual)**: Full end-to-end interface in **English** and **Telugu (తెలుగు)** with one-click toggling.
- **⚡ AI Scheme Navigator**: Integrates **Groq Llama 3.3 70B** to generate personalized, empathetic, dignity-first eligibility explanations and application roadmaps.
- **🛡️ Deterministic Offline Engine**: Fully functional offline rule-based eligibility matcher for 100% reliable matching even without API connectivity.
- **🔊 Voice/Audio Accessibility Helper**: Built-in audio prompts to empower citizens with low digital literacy.
- **📋 Step-by-Step Application Roadmap**: Clear breakdown of required documents, eligibility criteria, and where to apply (MeeSeva, Grama Sachivalayam, or Online Portals).
- **🎉 Interactive & Accessible UI**: Responsive cards, impact calculator, progress tracker, and festive celebration animations.

---

## 🏛️ Schemes Covered

### Telangana Schemes
- **Rythu Bandhu & Rythu Bharosa** (Farmer Investment Support)
- **Aasara Pensions** (Old Age, Widow, Divyangjan, Weavers, Toddy Tappers)
- **Maha Lakshmi Scheme** (Free TSRTC Bus Travel & Financial Assistance)
- **Gruha Jyothi** (200 Units Free Electricity)
- **Kalyana Lakshmi / Shaadi Mubarak**
- **Indiramma Indlu** (Housing Assistance)
- **Arogyasri Telangana** (Health Insurance Coverage)

### Andhra Pradesh Schemes
- **YSR / PM Rythu Bharosa** (Farmer Support)
- **YSR Cheyutha & Aasara** (Women Empowerment)
- **YSR Pension Kanuka** (Social Security Pensions)
- **Jagananna Amma Vodi** (Education Assistance)
- **Dr. YSR Aarogyasri** (Comprehensive Health Protection)
- **YSR Sunna Vaddi** (Zero-Interest Loans for SHGs)

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0 or higher)
- [Git](https://git-scm.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/prajala-hakku.git
cd prajala-hakku
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables (Optional)
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Add your free Groq API key from [console.groq.com](https://console.groq.com):
```env
GROQ_API_KEY=your_groq_api_key_here
```
*(Note: If no API key is provided, the application automatically uses the offline deterministic matching engine).*

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🚀 Production Deployment

The repository includes a Netlify configuration in `netlify.toml`. Connect this GitHub repository to a Netlify site and deploy with the configured `npm run build` command. The site works without Groq using deterministic matching. If AI explanations are desired, add `GROQ_API_KEY` as a server-side environment variable in the Netlify site settings; do not prefix it with `NEXT_PUBLIC_` or commit a real key.

Run `npm run lint`, `npm run build`, and `npm test` before deployment. For HTTP smoke tests, start the production server with `npm run start` and run `npm run test:e2e` in a second terminal.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Frontend**: React 18, Tailwind CSS, Lucide Icons, Canvas Confetti
- **Language**: TypeScript
- **AI Backend**: [Groq Cloud SDK](https://groq.com/)
- **Localization**: Custom i18n engine with full Telugu/English phonetic transliteration support

---

## 📁 Project Structure

```text
├── app/
│   ├── api/match/route.ts   # API Endpoint for rule matching + Groq AI enrichment
│   ├── form/page.tsx        # Citizen profile multi-step intake questionnaire
│   ├── results/page.tsx     # Personalized entitlement cards & claim roadmaps
│   ├── globals.css          # Tailwind and custom UI theme
│   ├── layout.tsx           # Global app layout & font configurations
│   └── page.tsx             # Landing hero & feature overview
├── components/
│   ├── AudioHelper.tsx      # Voice reading and audio helper component
│   ├── ImpactBanner.tsx     # Entitlement valuation & savings counter
│   ├── LanguageToggle.tsx   # Language switch component (EN / TE)
│   ├── ProgressBar.tsx      # Visual step indicator
│   └── SchemeCard.tsx       # Scheme display card with document checklist
├── data/
│   └── schemes.json         # Comprehensive database of AP & Telangana schemes
├── lib/
│   ├── districts.ts         # District & Mandal registry for TS & AP
│   ├── groq.ts              # Groq AI client configuration & prompt template
│   ├── i18n.ts              # English and Telugu localization dictionary
│   └── matcher.ts           # Deterministic offline rule matching engine
└── public/                  # Static assets and icons
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to open an issue or submit a pull request.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
