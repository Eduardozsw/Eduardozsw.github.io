# Portfolio — Design Doc

**Date:** 2026-06-22
**Owner:** Carlos Eduardo da Silva Souto Maior
**Goal:** Single-page personal portfolio to land software engineering jobs/internships. A recruiter should grasp the candidate's level in under 30 seconds.

## Summary

A minimalist, single-page, text-forward portfolio in the spirit of [felipearcela.com](https://felipearcela.com/) — light "paper" theme, lowercase, typographic, conversational tone. Built with Next.js (App Router) + TypeScript + Tailwind, deployed static (SSG) on Vercel. No backend, no database, no client state.

References that shaped this: [ttiago.com](https://www.ttiago.com/) (ultra-minimal single page) and [felipearcela.com](https://felipearcela.com/) (light, lowercase, sectioned). Explicitly **not** copied: ttiago's green text and character/avatar figure.

## Visual identity

- **Theme:** light "paper". Off-white background (~`#fafaf9`), near-black text (~`#1a1a1a`), gray for metadata (dates, stack).
- **Accent:** one subtle accent for links/hover — ink-blue or dark moss green (NOT neon green). Exact value chosen during implementation.
- **Typography:** single typeface, generously spaced. Sans (Inter/Geist) for body; optional serif touch on the name. Everything lowercase.
- **Layout:** narrow column (~640px), lots of breathing room. Mobile-first responsive.
- **Dark mode:** optional via `prefers-color-scheme` (CSS only, no JS).

## Content structure

Single page, vertical scroll. Tone: English, conversational, lowercase.

**Hero**
- name: `carlos eduardo`
- role line: `software engineer @ cx enterprise`
- location: `🇧🇷 joão pessoa, brazil`
- one short intro paragraph, personal tone (copy refined during build). Draft: *"computer science student & full stack engineer. i like building products with ai — rag pipelines, agents, real-time scraping. currently shipping leadshot at cx enterprise."*
- links line: `github ↗ · linkedin ↗ · email ↗ · resume (pdf) ↗`

**`experience`** (before projects — paid roles weigh more for recruiters). 3 items, each: role + company + period (gray) + 1–2 impact sentences.
- Cx Enterprise — Software Engineer (01/2026–present): full stack on Leadshot (Next.js + FastAPI, Docker, PostgreSQL); joined pre-beta, full front-end refactor, fixed critical auth/navigation flows, shipped email 2FA via Twilio SendGrid. Now in beta with 5 companies.
- Trilha (student program) — Software Engineer (08/2025–12/2025): activity-management platform, Next.js 15 + Go (Fiber), groups/submissions + teacher dashboard.
- StarVortexTech — Software Engineer (09/2023–06/2024): front-end architecture refactor (HTML/CSS/JS), cross-browser, responsiveness, CRO focus.

**`projects`** 3 items, each: name + link (github/site) + 1 sentence + stack in gray.
- Doc-Agent — RAG Q&A over docs; Pinecone + OpenAI embeddings + Claude Haiku orchestration; validation guardrail + LLM-as-judge eval harness gating regressions in CI (GitHub Actions).
- HotelAI — WhatsApp chatbot, OpenAI (GPT-4o-mini) + real-time Trivago scraping (Playwright); async with BullMQ/Redis, per-user distributed lock, persisted history; Docker + Caddy.
- Jira-clone — full Kanban with drag-and-drop; Next.js (App Router), Hono + Bun backend, Appwrite; Zod + React Hook Form, React Query. Deployed on Vercel.

**`education`** — UNIPÊ, Bacharelado em Ciência da Computação, 02/2025–02/2028.

**Footer** — tiny: `built with next.js · 2026`.

**Excluded (YAGNI):** separate `tools` section (stack stays embedded), analytics, bilingual toggle, blog, contact form, CMS.

## Technical architecture

- **Stack:** Next.js (App Router) + TypeScript + Tailwind. Deploy on Vercel. Static (SSG) — no DB, no API, no state.
- **Content separated from presentation:** typed data in `lib/content.ts`; updating an experience/project = editing a typed object, not JSX.
- **Components (small, single-purpose):** `Hero`, `Section`, `ExperienceItem`, `ProjectItem`, `Links`.
- **Fonts:** `next/font` (no layout shift).
- **Dark mode:** `prefers-color-scheme`, CSS only.
- **SEO/social:** Next metadata (title, description, Open Graph image) so the link looks good on LinkedIn. `resume.pdf` served from `/public`.
- **Accessibility:** semantic HTML, sufficient contrast, keyboard navigable.
- **No analytics/tracking in v1** (Vercel Analytics can be added later in one line).

### Folder structure
```
app/        layout.tsx, page.tsx, globals.css
components/  Hero.tsx, Section.tsx, ExperienceItem.tsx, ProjectItem.tsx, Links.tsx
lib/         content.ts   (typed data)
public/      resume.pdf, og-image
```

## Success criteria

- Loads as a single static page; legible on mobile and desktop.
- Recruiter can identify role, level, key projects, and contact links within ~30 seconds.
- Link preview renders correctly on LinkedIn (OG tags).
- Resume PDF downloadable from the page.
- Lighthouse: accessibility and SEO green.

## Open items (decide during build)

- Exact accent color (ink-blue vs dark moss).
- Final intro paragraph copy.
- Whether to include a serif on the name.
- OG image (simple text-based vs designed).
