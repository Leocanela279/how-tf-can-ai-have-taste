import { mkdir, rm, writeFile, copyFile, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { site, projects } from "./content.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "dist");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const handle = new URL(site.github).pathname.split("/").filter(Boolean)[0];
const githubLabel = `github.com/${handle}`;
const initials = site.name
  .split(/\s+/)
  .filter(Boolean)
  .slice(0, 2)
  .map((word) => word[0].toUpperCase())
  .join("");

const openIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const externalIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M14 6h4v4M18 6l-8 8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 13.5V18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function avatar(large) {
  return `<div class="avatar${large ? " avatar-lg" : ""}" aria-hidden="true">${esc(initials)}</div>`;
}

function bar(opts = {}) {
  const leading = opts.back
    ? `<a class="bar-back" href="${opts.back.href}">← ${esc(opts.back.label)}</a>`
    : `<a class="bar-id" href="/"><span class="bar-name">${esc(opts.title)}</span></a>`;
  const trailing = opts.back
    ? `<a class="bar-home" href="/">${esc(site.name)}</a>`
    : `<nav class="bar-nav" aria-label="Main navigation"><a href="#projects">Work</a><a href="#contact">Contact</a></nav>`;
  return `<header class="bar">${leading}${trailing}</header>`;
}

const contactLine = `<p class="contact-line">Write to me at <a class="mail u" href="mailto:${site.email}">${esc(site.email)}</a>.</p>`;

function page({ title, description, body }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#f8f9fb">
<link rel="preload" href="/fonts/geist-latin-ext-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><circle cx="8" cy="8" r="4" fill="#355de6"/></svg>')}">
</head>
<body>
${body}
</body>
</html>
`;
}

function profile() {
  return `<section class="hero" aria-labelledby="today">
  <p class="eyebrow">${esc(site.role)} · ${esc(site.city)}</p>
  <h1 id="today" class="display">A little about how I work.</h1>
  <p class="bio">${esc(site.today)}</p>
  <div class="hero-links">
    <a class="primary-link" href="mailto:${site.email}">Get in touch</a>
    <a class="text-link" href="${site.github}" target="_blank" rel="noopener">GitHub ${externalIcon}</a>
  </div>
</section>`;
}

function postCard(p) {
  return `<details class="project">
  <summary class="project-toggle">
    <span class="project-label"><span class="post-title">${esc(p.title)}</span><span class="project-role">${esc(p.role)}</span></span>
    <time class="project-year" datetime="${esc(p.year)}">${esc(p.year)}</time>
    <span class="project-chevron" aria-hidden="true">⌄</span>
    <span class="sr-only">Project information</span>
  </summary>
  <div class="project-expanded">
    <div class="project-copy">${p.body.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}</div>
    <div class="project-tech"><p class="project-detail-label">Built with</p>
      <ul class="project-stack" aria-label="Technology used">${p.stack.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    </div>
    ${p.underneath?.length ? `<ul class="project-notes">${p.underneath.map((note) => `<li>${esc(note)}</li>`).join("")}</ul>` : ""}
    <div class="project-actions">
      <a class="project-external" href="${p.link.href}" target="_blank" rel="noopener">${esc(p.link.text)} ↗</a>
      <a class="project-page-link" href="/work/${p.slug}/">Read project notes</a>
    </div>
  </div>
</details>`;
}

function home() {
  const body = `${bar({ title: site.name })}
<main class="home-main">
${profile()}
<section class="projects-section" id="projects" aria-labelledby="projects-label">
  <div class="section-heading"><h2 id="projects-label">Selected work</h2></div>
  <div class="project-list">
${projects.map((project) => postCard(project)).join("\n")}
  </div>
</section>
<section class="contact-section" id="contact" aria-labelledby="contact-label">
  <h2 id="contact-label">Have a project in mind?</h2>
  <p>I’m always happy to talk about good work and interesting problems.</p>
  ${contactLine}
</section>
<footer class="site-footer"><span>© ${new Date().getFullYear()} ${esc(site.name)}</span><a href="${site.github}" target="_blank" rel="noopener">${esc(githubLabel)} ↗</a></footer>
</main>`;
  return page({
    title: `${site.name} — ${site.role}`,
    description: `${site.name}, ${site.role.toLowerCase()} in ${site.city}.`,
    body,
  });
}

function project(p, i) {
  const next = projects[(i + 1) % projects.length];
  const body = `${bar({ back: { href: "/", label: "All work" } })}
<main class="home-main">
<section aria-labelledby="project-label">
  <h2 id="project-label" class="sr-only">Project</h2>
  <article class="detail">
    <div class="detail-author">
      ${avatar(false)}
      <div>
        <p class="by-name"><a href="/">${esc(site.name)}</a></p>
        <p class="by-handle"><a href="${site.github}" target="_blank" rel="noopener">@${esc(handle)}</a></p>
      </div>
    </div>
    <h1 class="detail-title">${esc(p.title)}</h1>
    <dl class="facts">
      <dt>Year</dt><dd><time datetime="${esc(p.year)}">${esc(p.year)}</time></dd>
      <dt>Role</dt><dd>${esc(p.role)}</dd>
      <dt>Stack</dt><dd class="chips">${p.stack.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</dd>
    </dl>
    <div class="copy copy-lg">
${p.body.map((t) => `      <p>${esc(t)}</p>`).join("\n")}
    </div>
  </article>
</section>
<section class="sec" aria-labelledby="underneath-label">
  <h2 id="underneath-label">Underneath</h2>
  <ul class="notes">
${p.underneath.map((t) => `    <li>${esc(t)}</li>`).join("\n")}
  </ul>
</section>
<section class="sec" aria-labelledby="links-label">
  <h2 id="links-label">Links</h2>
  <div class="links">
    <p><a class="hit" href="${p.link.href}" target="_blank" rel="noopener"><span class="u">${esc(p.link.text)}</span><span class="arrow" aria-hidden="true">↗</span></a></p>
    <p><a class="hit" href="/work/${next.slug}/"><span class="u">Next: ${esc(next.title)}</span><span class="arrow" aria-hidden="true">→</span></a></p>
    ${contactLine}
  </div>
</section>
</main>`;
  return page({
    title: `${p.title} — ${site.name}`,
    description: p.body[0],
    body,
  });
}

async function write(path, html) {
  const file = join(out, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

await rm(out, { recursive: true, force: true });
await mkdir(join(out, "fonts"), { recursive: true });
const fontDir = join(root, "node_modules/@fontsource-variable/geist/files");
for (const f of ["geist-latin-wght-normal.woff2", "geist-latin-ext-wght-normal.woff2"]) {
  await copyFile(join(fontDir, f), join(out, "fonts", f));
}
await copyFile(
  join(root, "node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2"),
  join(out, "fonts", "geist-mono-latin-wght-normal.woff2"),
);
await writeFile(join(out, "styles.css"), await readFile(join(root, "styles.css")));
await write("index.html", home());
for (const [i, p] of projects.entries()) await write(`work/${p.slug}/index.html`, project(p, i));
await write(
  "404.html",
  page({
    title: `Not found — ${site.name}`,
    description: "This page doesn't exist.",
    body: `${bar({ back: { href: "/", label: "All work" } })}
<main>
<section class="empty">
  <h2 class="kicker">404</h2>
  <h1>Nothing here.</h1>
  <p>This page doesn't exist or has moved.</p>
</section>
</main>`,
  }),
);
console.log(`Built ${1 + projects.length} pages into dist/`);
