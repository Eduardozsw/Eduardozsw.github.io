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
