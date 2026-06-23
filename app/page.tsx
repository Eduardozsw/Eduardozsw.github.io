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
