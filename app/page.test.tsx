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
