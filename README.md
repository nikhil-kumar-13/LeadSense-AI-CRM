# LeadSense – AI-Powered CRM for Small Businesses

LeadSense is a full-stack, AI-powered Customer Relationship Management (CRM) platform built with **Next.js App Router (JavaScript)**, **MongoDB/Mongoose**, and a **Python Flask AI/ML microservice**.

## Tech Stack

- **Frontend & Main Backend:** Next.js (App Router, JavaScript/JSX), React, Tailwind CSS, Recharts, Lucide Icons
- **Database:** MongoDB & Mongoose
- **Authentication & Authorization:** Secure session/JWT auth with Admin & Sales Rep roles
- **AI/ML Microservice:** Python, Flask, Scikit-learn, Pandas, NumPy, NLP Sentiment Analysis, Gemini API
- **Version Control:** Git & GitHub

## Project Structure

```text
LeadSense-AI-CRM/
├── src/
│   └── app/
│       ├── globals.css      # Global styles & Tailwind CSS import
│       ├── layout.js        # Root layout wrapping all pages
│       └── page.js          # Home landing page
├── ai-service/              # Python Flask AI/ML microservice (Days 22–27)
├── .env.example             # Environment variable template (safe placeholders)
├── .gitignore               # Ignored files (node_modules, .next, .env)
├── jsconfig.json            # Path alias config (@/ -> src/)
├── next.config.mjs          # Next.js configuration
├── postcss.config.mjs       # PostCSS configuration for Tailwind CSS v4
├── package.json             # Project dependencies & scripts
└── README.md                # Project documentation
```

## Getting Started (Local Development)

```powershell
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Progress

- [x] Day 01: Next.js App Router setup (JavaScript + Tailwind CSS), folder structure, and Git initialization.
- [x] Day 02: Reusable CRM layout shell (responsive Sidebar, Top Navbar, PageHeader, and App Router navigation).
- [x] Day 03: Futuristic dark navy/purple/cyan Holographic Grid background + glassmorphism Dashboard UI (KPIs, Kanban preview, Lead Score gauge, Recharts graphs, follow-up flow).
- [x] Day 04: MongoDB connection utility (`src/lib/db.js`) with cached Mongoose pooling and `/api/health` route handler.
- [ ] Day 05–30: In progress.
