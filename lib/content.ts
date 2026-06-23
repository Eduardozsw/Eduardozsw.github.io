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
