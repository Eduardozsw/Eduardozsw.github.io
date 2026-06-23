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
