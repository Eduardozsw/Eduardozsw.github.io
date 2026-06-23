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
