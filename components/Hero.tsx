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
