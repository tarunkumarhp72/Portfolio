# Tarun Kumar — Portfolio

A single-page portfolio for Tarun Kumar, a backend engineer working with Java,
Spring Boot, microservices, and SQL.

The design is an editorial dossier: a fixed index rail, a typographic hero, a
conceptual system map, a scroll-linked timeline, and a compact record of
education and certifications. It is built to stay readable, fast, and quiet
rather than to look like a component demo.

## Stack

- Vite 8, React 19, TypeScript
- Tailwind CSS v4 with a custom token layer
- Motion for reveals, the scroll progress bar, the active-section indicator,
  and micro-interactions
- Radix primitives and selected components adapted from the local Watermelon UI
  library
- Bricolage Grotesque, IBM Plex Sans, and IBM Plex Mono via Fontsource

## Development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

`npm run typecheck` runs the TypeScript project build without bundling.

## Content

All profile content lives in [`src/data/profile.ts`](src/data/profile.ts):
experience, work notes, toolkit, awards, certifications, education, and
navigation. Edit that file to correct or extend the site; the sections read from
it directly.

Work notes are deliberately high-level. Client-specific details are under NDA,
so the portfolio describes the shape of the work rather than inventing case
studies.

## Structure

```
src/
  components/
    animate-ui/     scroll progress, copy button, motion slot
    hero/           hero and interactive system map
    landing/        heading and subheading typography
    layout/         section shell, desktop rail, mobile header
    motion/         reveal primitives
    sections/       profile, experience, work, toolkit, credentials, contact
    ui/             button, badge, sheet, tooltip
  data/profile.ts   single source of content
  hooks/            active section, local time, controlled state
  index.css         tokens, base styles, custom utilities
```
