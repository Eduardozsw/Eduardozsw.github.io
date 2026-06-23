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
