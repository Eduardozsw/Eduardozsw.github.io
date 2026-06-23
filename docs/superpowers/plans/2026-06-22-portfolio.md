# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page, static personal portfolio (Next.js + Tailwind, deployed on Vercel) that lets a recruiter grasp Carlos Eduardo's level in ~30 seconds.

**Architecture:** Next.js App Router, fully static (SSG). All content lives in a typed `lib/content.ts` module, rendered by small single-purpose components. Light "paper" theme with optional `prefers-color-scheme` dark mode, CSS-only. No backend, no client state, no analytics.

**Tech Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + `next/font`. Deploy on Vercel.

## Global Constraints

- Language of site content: **English**, conversational tone, **all lowercase**.
- Theme: light "paper" — bg ~`#fafaf9`, text ~`#1a1a1a`, gray metadata. One subtle accent (ink-blue or dark moss; pick during Task 3). No neon green.
- Narrow centered column ~640px, mobile-first responsive.
- Content separated from presentation: components read from `lib/content.ts`, never hardcode copy.
- Email displayed: `eduardpc303@gmail.com`. GitHub: `Eduardozsw`. LinkedIn: `carloseduardossm`.
- Section order: hero → experience → projects → education → footer. No `tools` section. No analytics in v1.
- Each component is small and single-purpose.

---

### Task 1: Scaffold Next.js project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `postcss.config.mjs`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `.gitignore`
- Create: `public/resume.pdf` (copy of existing CV)

**Interfaces:**
- Produces: a running Next.js app at `/` showing a placeholder, Tailwind working.

- [ ] **Step 1: Initialize the project**

Run from the project root (where `CarlosEduardoCurriculo (1).pdf` lives):
```bash
git init
npx create-next-app@latest . --typescript --tailwind --app --eslint --no-src-dir --import-alias "@/*" --use-npm
```
Accept overwrite if prompted (the only existing files are the PDF and `docs/`, which create-next-app leaves alone). If it refuses due to non-empty dir, run with `--yes` and keep existing files.

- [ ] **Step 2: Copy the resume into public**

```bash
cp "CarlosEduardoCurriculo (1).pdf" public/resume.pdf
```

- [ ] **Step 3: Run the dev server and verify it boots**

Run: `npm run dev`
Expected: server starts on `http://localhost:3000`, default Next page renders with no errors. Stop with Ctrl-C.

- [ ] **Step 4: Verify production build passes**

Run: `npm run build`
Expected: build completes, `/` listed as static (○ or ●). No type errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: scaffold next.js portfolio with tailwind"
```

---

### Task 2: Typed content module

**Files:**
- Create: `lib/content.ts`
- Test: `lib/content.test.ts`

**Interfaces:**
- Produces:
  - `type Link = { label: string; href: string }`
  - `type Experience = { role: string; company: string; period: string; description: string }`
  - `type Project = { name: string; href: string; description: string; stack: string }`
  - `type Education = { school: string; degree: string; period: string }`
  - `export const profile: { name: string; role: string; location: string; intro: string; links: Link[] }`
  - `export const experience: Experience[]`
  - `export const projects: Project[]`
  - `export const education: Education[]`

This task adds a test runner (Vitest) so content can be unit-tested without a browser.

- [ ] **Step 1: Add Vitest**

```bash
npm install -D vitest
```
Add to `package.json` scripts: `"test": "vitest run"`.

- [ ] **Step 2: Write the failing test**

Create `lib/content.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { profile, experience, projects, education } from "./content";

describe("content", () => {
  it("has a profile with all four links", () => {
    expect(profile.name).toBe("carlos eduardo");
    expect(profile.links.map((l) => l.label)).toEqual([
      "github", "linkedin", "email", "resume",
    ]);
    expect(profile.links.find((l) => l.label === "email")?.href).toBe(
      "mailto:eduardpc303@gmail.com"
    );
    expect(profile.links.find((l) => l.label === "resume")?.href).toBe(
      "/resume.pdf"
    );
  });

  it("has three experiences in reverse-chronological order", () => {
    expect(experience).toHaveLength(3);
    expect(experience[0].company).toBe("cx enterprise");
  });

  it("has three projects each with a non-empty stack", () => {
    expect(projects).toHaveLength(3);
    expect(projects.every((p) => p.stack.length > 0)).toBe(true);
  });

  it("has one education entry", () => {
    expect(education).toHaveLength(1);
    expect(education[0].school).toContain("unipê");
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test`
Expected: FAIL — cannot find module `./content`.

- [ ] **Step 4: Write the content module**

Create `lib/content.ts` (all lowercase copy):
```ts
export type Link = { label: string; href: string };
export type Experience = { role: string; company: string; period: string; description: string };
export type Project = { name: string; href: string; description: string; stack: string };
export type Education = { school: string; degree: string; period: string };

export const profile: {
  name: string;
  role: string;
  location: string;
  intro: string;
  links: Link[];
} = {
  name: "carlos eduardo",
  role: "software engineer @ cx enterprise",
  location: "🇧🇷 joão pessoa, brazil",
  intro:
    "computer science student & full stack engineer. i like building products with ai — rag pipelines, agents, and real-time scraping. currently shipping leadshot at cx enterprise.",
  links: [
    { label: "github", href: "https://github.com/Eduardozsw" },
    { label: "linkedin", href: "https://linkedin.com/in/carloseduardossm" },
    { label: "email", href: "mailto:eduardpc303@gmail.com" },
    { label: "resume", href: "/resume.pdf" },
  ],
};

export const experience: Experience[] = [
  {
    role: "software engineer",
    company: "cx enterprise",
    period: "jan 2026 — present",
    description:
      "full stack on leadshot (next.js + fastapi, docker, postgres). joined pre-beta: led a full front-end refactor, fixed critical auth and navigation flows, and shipped email 2fa via twilio sendgrid. now in beta with 5 companies.",
  },
  {
    role: "software engineer",
    company: "trilha (student program)",
    period: "aug 2025 — dec 2025",
    description:
      "built an activity-management platform with next.js 15 and go (fiber): students form groups and submit work, teachers track deliveries through a dashboard. jwt, oauth2, swagger/openapi.",
  },
  {
    role: "software engineer",
    company: "starvortextech",
    period: "sep 2023 — jun 2024",
    description:
      "refactored the front-end architecture (html/css/js) for cross-browser support, responsiveness, and interactivity, with a focus on conversion-rate optimization.",
  },
];

export const projects: Project[] = [
  {
    name: "doc-agent",
    href: "https://github.com/Eduardozsw",
    description:
      "rag q&a over documents: pinecone vector retrieval, openai embeddings, claude haiku orchestration. a validation guardrail mitigates hallucinations and an llm-as-judge eval harness gates quality regressions in ci.",
    stack: "python · pinecone · openai · claude · github actions",
  },
  {
    name: "hotelai",
    href: "https://github.com/Eduardozsw",
    description:
      "whatsapp chatbot powered by gpt-4o-mini with real-time trivago scraping via playwright. async processing with bullmq/redis, per-user distributed locks, and persisted conversation history.",
    stack: "typescript · playwright · bullmq · redis · openai",
  },
  {
    name: "jira-clone",
    href: "https://github.com/Eduardozsw",
    description:
      "full kanban tool with drag-and-drop. next.js (app router) front-end, hono + bun backend, appwrite for data and auth. zod + react hook form validation, react query for async state.",
    stack: "next.js · hono · bun · appwrite · react query",
  },
];

export const education: Education[] = [
  {
    school: "unipê — joão pessoa",
    degree: "b.sc. computer science",
    period: "feb 2025 — feb 2028",
  },
];
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test`
Expected: PASS — all 4 tests green.

- [ ] **Step 6: Commit**

```bash
git add lib/content.ts lib/content.test.ts package.json package-lock.json
git commit -m "feat: add typed content module with tests"
```

---

### Task 3: Theme, fonts, and global styles

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `tailwind.config.ts`

**Interfaces:**
- Produces: page wrapper styling (paper bg, near-black text, accent color, narrow column), `next/font` loaded, dark mode via `prefers-color-scheme`. `app/page.tsx` content will render centered in a ~640px column.

- [ ] **Step 1: Load the font in layout**

In `app/layout.tsx`, import Inter via `next/font/google` and apply to `<body>`:
```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "carlos eduardo — software engineer",
  description:
    "full stack software engineer building ai-powered products. rag pipelines, agents, real-time scraping.",
  openGraph: {
    title: "carlos eduardo — software engineer",
    description:
      "full stack software engineer building ai-powered products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Define theme tokens and base styles**

Replace `app/globals.css` with (pick the accent — `#2d4a3e` dark moss used here; swap to ink-blue `#2a3f6b` if preferred):
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #fafaf9;
  --text: #1a1a1a;
  --muted: #6b6b6b;
  --accent: #2d4a3e;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #161615;
    --text: #ededeb;
    --muted: #9a9a96;
    --accent: #8fbfa6;
  }
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-inter), system-ui, sans-serif;
  line-height: 1.6;
}

a {
  color: var(--accent);
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
```

- [ ] **Step 3: Verify the build still passes**

Run: `npm run build`
Expected: build completes with no errors.

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx app/globals.css tailwind.config.ts
git commit -m "feat: add paper theme, fonts, and dark mode"
```

---

### Task 4: Presentational components

**Files:**
- Create: `components/Links.tsx`, `components/Section.tsx`, `components/ExperienceItem.tsx`, `components/ProjectItem.tsx`, `components/Hero.tsx`

**Interfaces:**
- Consumes: types and data from `lib/content.ts` (Task 2).
- Produces:
  - `Links({ links }: { links: Link[] })` — renders links separated by ` · `, external links get `target="_blank" rel="noreferrer"` and a `↗`.
  - `Section({ title, children }: { title: string; children: React.ReactNode })` — a `<section>` with a lowercase gray heading.
  - `ExperienceItem({ item }: { item: Experience })`.
  - `ProjectItem({ item }: { item: Project })`.
  - `Hero({ profile }: { profile: typeof import("@/lib/content").profile })` — name, role, location, intro, links.

These are pure presentational components (no tests — covered by the render test in Task 5). Keep each file focused.

- [ ] **Step 1: Create `components/Links.tsx`**

```tsx
import type { Link } from "@/lib/content";

export function Links({ links }: { links: Link[] }) {
  return (
    <p className="flex flex-wrap gap-x-2 gap-y-1 text-sm">
      {links.map((link, i) => {
        const external = link.href.startsWith("http");
        return (
          <span key={link.label}>
            <a
              href={link.href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {link.label}
              {external ? " ↗" : ""}
            </a>
            {i < links.length - 1 ? <span className="text-[var(--muted)]"> · </span> : null}
          </span>
        );
      })}
    </p>
  );
}
```

- [ ] **Step 2: Create `components/Section.tsx`**

```tsx
export function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-sm lowercase tracking-wide text-[var(--muted)]">
        {title}
      </h2>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  );
}
```

- [ ] **Step 3: Create `components/ExperienceItem.tsx`**

```tsx
import type { Experience } from "@/lib/content";

export function ExperienceItem({ item }: { item: Experience }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
        <span className="font-medium">
          {item.role} · {item.company}
        </span>
        <span className="text-sm text-[var(--muted)]">{item.period}</span>
      </div>
      <p className="mt-1 text-[var(--text)]">{item.description}</p>
    </div>
  );
}
```

- [ ] **Step 4: Create `components/ProjectItem.tsx`**

```tsx
import type { Project } from "@/lib/content";

export function ProjectItem({ item }: { item: Project }) {
  return (
    <div>
      <a href={item.href} target="_blank" rel="noreferrer" className="font-medium">
        {item.name} ↗
      </a>
      <p className="mt-1">{item.description}</p>
      <p className="mt-1 text-sm text-[var(--muted)]">{item.stack}</p>
    </div>
  );
}
```

- [ ] **Step 5: Create `components/Hero.tsx`**

```tsx
import type { profile as Profile } from "@/lib/content";
import { Links } from "./Links";

export function Hero({ profile }: { profile: typeof Profile }) {
  return (
    <header>
      <h1 className="text-2xl font-semibold lowercase">{profile.name}</h1>
      <p className="mt-1 text-[var(--muted)]">{profile.role}</p>
      <p className="text-[var(--muted)]">{profile.location}</p>
      <p className="mt-4 max-w-prose">{profile.intro}</p>
      <div className="mt-4">
        <Links links={profile.links} />
      </div>
    </header>
  );
}
```

- [ ] **Step 6: Verify the build passes**

Run: `npm run build`
Expected: build completes, no type errors.

- [ ] **Step 7: Commit**

```bash
git add components/
git commit -m "feat: add presentational components"
```

---

### Task 5: Assemble the page

**Files:**
- Modify: `app/page.tsx`
- Test: `app/page.test.tsx`

**Interfaces:**
- Consumes: all components (Task 4) and content (Task 2).
- Produces: the final `/` page — hero, experience, projects, education, footer in a centered ~640px column.

- [ ] **Step 1: Add render-testing deps**

```bash
npm install -D @testing-library/react @testing-library/dom jsdom
```
In `vitest.config.ts` (create if absent), set the test environment to `jsdom`:
```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { environment: "jsdom" },
});
```

- [ ] **Step 2: Write the failing page test**

Create `app/page.test.tsx`:
```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Page from "./page";

describe("portfolio page", () => {
  it("renders the name as a heading", () => {
    render(<Page />);
    expect(
      screen.getByRole("heading", { level: 1, name: "carlos eduardo" })
    ).toBeDefined();
  });

  it("renders all section headings", () => {
    render(<Page />);
    for (const title of ["experience", "projects", "education"]) {
      expect(screen.getByRole("heading", { level: 2, name: title })).toBeDefined();
    }
  });

  it("renders a resume link to the pdf", () => {
    render(<Page />);
    const resume = screen.getByRole("link", { name: /resume/ });
    expect(resume.getAttribute("href")).toBe("/resume.pdf");
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test`
Expected: FAIL — page still renders the scaffold default, headings not found.

- [ ] **Step 4: Implement the page**

Replace `app/page.tsx`:
```tsx
import { profile, experience, projects, education } from "@/lib/content";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ExperienceItem } from "@/components/ExperienceItem";
import { ProjectItem } from "@/components/ProjectItem";

export default function Page() {
  return (
    <main className="mx-auto max-w-[640px] px-6 py-16">
      <Hero profile={profile} />

      <Section title="experience">
        {experience.map((item) => (
          <ExperienceItem key={item.company} item={item} />
        ))}
      </Section>

      <Section title="projects">
        {projects.map((item) => (
          <ProjectItem key={item.name} item={item} />
        ))}
      </Section>

      <Section title="education">
        {education.map((item) => (
          <div key={item.school}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-2">
              <span className="font-medium">{item.school}</span>
              <span className="text-sm text-[var(--muted)]">{item.period}</span>
            </div>
            <p className="mt-1 text-[var(--muted)]">{item.degree}</p>
          </div>
        ))}
      </Section>

      <footer className="mt-16 text-sm text-[var(--muted)]">
        built with next.js · 2026
      </footer>
    </main>
  );
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test`
Expected: PASS — all page + content tests green.

- [ ] **Step 6: Verify production build**

Run: `npm run build`
Expected: `/` builds as static, no errors.

- [ ] **Step 7: Commit**

```bash
git add app/page.tsx app/page.test.tsx vitest.config.ts package.json package-lock.json
git commit -m "feat: assemble portfolio page"
```

---

### Task 6: Deploy to Vercel

**Files:**
- Create: `README.md` (short — local dev + deploy notes)

**Interfaces:**
- Consumes: the working build (Task 5).
- Produces: a live URL.

- [ ] **Step 1: Write a short README**

Create `README.md`:
```markdown
# portfolio

single-page personal portfolio. next.js (app router) + tailwind, static.

## dev
npm install
npm run dev      # http://localhost:3000
npm test         # vitest
npm run build    # production build

content lives in `lib/content.ts`.
```

- [ ] **Step 2: Push to GitHub**

```bash
git add README.md
git commit -m "docs: add readme"
gh repo create portfolio --public --source=. --push
```
(If `gh` is not authenticated, the user runs `! gh auth login` in this session first.)

- [ ] **Step 3: Deploy on Vercel**

Run: `npx vercel --prod` (user authenticates interactively in the session if needed), OR import the GitHub repo at vercel.com. Framework auto-detected as Next.js.
Expected: a live `*.vercel.app` URL serving the portfolio.

- [ ] **Step 4: Verify the live site**

Open the URL. Confirm: hero renders, all links work, `/resume.pdf` opens, link preview tags present (view-source shows OG meta).

---

## Self-Review

**Spec coverage:**
- Visual identity (paper theme, accent, lowercase, narrow column, dark mode) → Task 3. ✓
- Hero (name/role/location/intro/links) → Tasks 2, 4 (Hero), 5. ✓
- experience / projects / education sections, order → Tasks 2, 5. ✓
- Content separated from presentation → Task 2 (`lib/content.ts`). ✓
- Small single-purpose components → Task 4. ✓
- next/font, SEO/OG metadata → Task 3. ✓
- resume.pdf from /public → Tasks 1, 2 (link), 5. ✓
- No tools section, no analytics → respected (not built). ✓
- Static SSG, Vercel deploy → Tasks 1, 6. ✓
- Accessibility (semantic HTML, headings, keyboard) → Tasks 4, 5 (roles tested). ✓

**Placeholder scan:** No TBD/TODO. Accent color has a concrete default (`#2d4a3e`) with a named alternative. Open spec items (intro copy, accent) resolved with concrete values in the plan.

**Type consistency:** `Link`, `Experience`, `Project`, `Education` defined in Task 2 and consumed with identical names/fields in Task 4. `profile.links` labels (`github/linkedin/email/resume`) match the Task 2 test and Task 5 resume-link test.
