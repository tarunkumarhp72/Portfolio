// Regenerates public/Tarun-Kumar-Resume.pdf from src/data/profile.ts.
// Run: node --experimental-strip-types scripts/make-resume.mjs  (needs Playwright installed)
import { createRequire } from "node:module";
import { education, experience, profile, projects, toolkit } from "../src/data/profile.ts";

const { chromium } = createRequire(import.meta.url)("playwright");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const picks = projects.filter((p) => p.featured && !p.status).slice(0, 4);

const html = `<!doctype html><meta charset="utf-8"><style>
@page { size: A4; margin: 14mm 15mm; }
body { font: 10pt/1.42 Arial, Helvetica, sans-serif; color: #111; margin: 0; }
h1 { font-size: 21pt; margin: 0; } h2 { font-size: 11.5pt; border-bottom: 1px solid #999; margin: 12px 0 6px; padding-bottom: 2px; }
h3 { font-size: 10.5pt; margin: 7px 0 0; } p { margin: 3px 0; } ul { margin: 3px 0; padding-left: 16px; }
a { color: #111; } .muted { color: #555; } section > div { break-inside: avoid; }
</style>
<h1>${esc(profile.name)}</h1>
<p>${esc(profile.role)} | ${esc(profile.location)}</p>
<p><a href="mailto:${profile.email}">${profile.email}</a> | <a href="${profile.github}">${profile.github.replace("https://", "")}</a> | <a href="${profile.linkedIn}">LinkedIn</a></p>
<h2>Summary</h2><p>${esc(profile.summary)}</p>
<h2>Experience</h2><section>${experience.map((c) => c.roles.map((r) => `<div><h3>${esc(r.title)}, ${esc(c.name)}</h3><p class="muted">${esc(r.period)} | ${esc(c.location)}</p>${list(r.highlights)}</div>`).join("")).join("")}</section>
<h2>Projects</h2><section>${picks.map((p) => `<div><h3><a href="${p.githubUrl}">${esc(p.name)}</a></h3><p>${esc(p.tagline)} <span class="muted">${esc(p.stack.slice(0, 5).join(", "))}</span></p></div>`).join("")}</section>
<h2>Skills</h2>${toolkit.map((g) => `<p><b>${esc(g.group)}:</b> ${esc(g.items.map((i) => i.name).join(", "))}</p>`).join("")}
<section><div><h2>Education</h2>${education.map((e) => `<p><b>${esc(e.qualification)}, ${esc(e.field)}</b>, ${esc(e.institution)} <span class="muted">(${esc(e.period)})</span></p>`).join("")}</div></section>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html);
await page.pdf({ path: "public/Tarun-Kumar-Resume.pdf", format: "A4", preferCSSPageSize: true });
await browser.close();
