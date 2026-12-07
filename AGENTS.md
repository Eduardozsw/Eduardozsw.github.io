# Portfolio — taste guide

Personal portfolio for Carlos Eduardo, a software engineer in João Pessoa, Brazil.
Audience: recruiters and engineers at big tech and unicorns (Nubank and peers).
They give the page about 10 seconds, so everything below serves that.

## References

What we take from each:

- **felipearcela.com**: one page, one column. The intro is one plain sentence about who he is. Work and
  projects are one-line entries. Lowercase, calm, personal.
- **devcelio.page**: the main model. One centered column, numbered and underlined sections (01, 02, ...),
  a casual voice. We don't copy its DOS/Notepad theme; see "Signature" below.
- **ttiago.com**: a small data sheet (Location / Currently / ...) and an avatar. Says almost nothing, and
  that's the point.

What we avoid, taken from luiz826.github.io and from generic templates:

- A slogan in the hero ("Building Intelligent Solutions"), "crafting", "passionate about", "impact millions".
- "Get in Touch" / "View Projects" CTA buttons, or a navbar with many links.
- Bold metrics scattered through paragraphs.

## Signature: plain and calm

(An Xbox 360 dashboard direction looked dated, and a condensed uppercase display face with highlighter links
looked aggressive. Both were dropped. giorgionicolas.com and ttiago.com are the bar for calm.)

- Background: a warm off-white (#f7f6f2), no texture. One column of 640px. No avatar.
- Type: Geist for everything, Geist Mono for section labels, dates and stacks. (IBM Plex was
  tried and read as corporate; its slab-serif mono stood out.)
  The name is the only large text (40px, weight 600, sentence case). No uppercase or condensed display faces.
- Color: ink for names, a softer ink for paragraphs, warm gray for meta. Olive green only on link hover and
  focus.
- Links: a thin underline. No highlighter backgrounds.
- The top holds the name, "Software engineer", one intro paragraph with no label (like giorgionicolas.com), then
  Email · GitHub · LinkedIn as pill buttons with small inline SVG icons. No anchor row.
- Sections: Experience, Recognition, Projects, Contact, each under a small lowercase mono label. Experience starts
  80px below the buttons; the others are 96px apart.

The theme is a skin, never a gate: all content is readable on first paint, no intro animation, no JS needed.

## Content

- English only.
- Every entry ends with a mono stack line, with only technologies the code really uses. Concrete numbers only
  when they're real ("in beta with 5 companies").
- Experience: title, place, dates, role, and a full description: what Carlos built, how it works and what
  changed because of it. Same depth as Recognition and Projects.
- Recognition: awards live here, not in Projects. Placement in the accent color, then event, track and date;
  a full description (the problem, how it works, Carlos's part) and links to the code and demo. Now: **Rastro**.
- Projects: only **Quilha**, unless decided otherwise. A full description (what it does, how it works, what
  makes it trustworthy) and a link.
- Contact: email, GitHub, LinkedIn. Nothing else.

## Banned

Gradient-text headings, purple/blue AI gradients, Inter by default, emoji bullets, skill progress bars,
"tech stack" logo walls, testimonial sections, glassmorphism cards everywhere, typewriter effects,
cursor-follower blobs, and any sentence that could appear on someone else's portfolio unchanged.
