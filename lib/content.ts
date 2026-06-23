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
    "computer science student & full stack engineer. i build products end to end — web apps, ai assistants, and real-time data pipelines. currently shipping leadshot at cx enterprise.",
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
      "full-stack engineer on leadshot, a b2b lead-generation web app (next.js front-end, fastapi back-end). i joined before beta and rebuilt the front-end to fix broken navigation and authentication, then shipped email-based two-factor auth with twilio sendgrid. it's now in beta with 5 companies on the platform.",
  },
  {
    role: "software engineer",
    company: "trilha (student program)",
    period: "aug 2025 — dec 2025",
    description:
      "built an activity-management platform from scratch: students form groups and submit their work, and professors follow every delivery through a dashboard. next.js 15 on the front, go (fiber) on the back, with jwt/oauth2 auth and a documented openapi.",
  },
  {
    role: "software engineer",
    company: "starvortextech",
    period: "sep 2023 — jun 2024",
    description:
      "rebuilt a company's front-end (html, css, javascript) so it worked consistently across browsers and screen sizes, with a focus on conversion-rate optimization — turning more visitors into customers.",
  },
];

export const projects: Project[] = [
  {
    name: "bem-te-vi",
    href: "https://github.com/Eduardozsw/Bem-te-vi",
    description:
      "a news-intelligence assistant: it reads my gmail newsletters and rss feeds, scores each story for relevance with ai, merges the same news reported across sources, and sends a daily digest to telegram. runs for free on a scheduled github action.",
    stack: "python · claude (litellm) · gmail api · telegram · github actions",
  },
  {
    name: "hotelai",
    href: "https://github.com/Eduardozsw/bot-hotel",
    description:
      "whatsapp chatbot powered by gpt-4o-mini with real-time trivago scraping via playwright. async processing with bullmq/redis, per-user distributed locks, and persisted conversation history.",
    stack: "typescript · playwright · bullmq · redis · openai",
  },
  {
    name: "jira-clone",
    href: "https://github.com/Eduardozsw/Jira-clone",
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
