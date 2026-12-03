import { readFile, writeFile, mkdir, rm, copyFile, readdir } from "node:fs/promises";
import { resolve, dirname, relative, extname } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";
import { reportBase } from "./deployment.mjs";

const project = fileURLToPath(new URL("..", import.meta.url));
const repo = resolve(project, "../..");
const source = resolve(repo, process.env.PERF_REPORT_SOURCE || "plans/native-showcase-performance-results.md");
const base = reportBase(process.env.PERF_REPORT_BASE);
// Derive measurement dates from immutable run timestamps before rendering.
if (!process.env.PERF_REPORT_SOURCE) {
  const { dateReportTables } = await import("../../performance/experiments/date-report-tables.mjs");
  await dateReportTables({ check: true });
}
const markdown = await readFile(source, "utf8");
const hash = (value) => createHash("sha256").update(value).digest("hex");
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
const slug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Logical chapters keep each HTML page, JSON payload, and live DOM small enough
// for mobile browsers (especially iOS Safari) while preserving the entire report.
const CHAPTER_SPECS = [
  {
    id: "index",
    file: "index.html",
    title: "Overview & reference",
    summary: "Headline cross-library comparison, latest Linux x86_64 optimization cohort, and second-pass summary.",
    sections: new Set([
      "linux-x86-64-refresh-and-en-reve-optimization-cohort-2026-12-02-2026-12-03",
      "second-pass-measurements",
      "first-reference-comparison",
    ]),
  },
  {
    id: "metrics",
    file: "metrics.html",
    title: "Core metrics & delivery",
    summary: "Loading, CLS, startup usability, bundle chunks, whole-page transfer, main-thread blocking, INP, memory, and diagnostics.",
    sections: new Set([
      "loading-and-visual-stability",
      "startup-usability",
      "production-files-and-chunking",
      "whole-page-delivery",
      "main-thread-work-and-load-blocking",
      "interaction-responsiveness",
      "memory-and-lifecycle",
      "supporting-diagnostics",
    ]),
  },
  {
    id: "analysis",
    file: "analysis.html",
    title: "Analysis & first-pass archive",
    summary: "Peer gap remediation, test conditions, reproduction steps, and first-pass engineering ledger.",
    sections: new Set([
      "comparing-gaps-and-choosing-remediation",
      "test-conditions-and-remaining-scope",
      "reproduce-and-inspect",
      "rendering-and-interaction-evidence",
      "first-pass-delivery-experiments",
      "first-pass-memory-lifecycle-and-audit-limits",
      "first-pass-engineering-hypotheses",
      "first-pass-verification-ledger",
      "recurrence-and-completion-boundaries",
    ]),
  },
  {
    id: "dom-review",
    file: "dom-review.html",
    title: "Connected DOM review",
    summary: "Shadow root counts, live DOM nodes, and structural inspection across showcase implementations.",
    sections: new Set(["connected-dom-review"]),
  },
  {
    id: "web-awesome",
    file: "web-awesome.html",
    title: "Web Awesome comparison",
    summary: "Contemporaneous paired comparison tables and detailed acquisitions for Web Awesome.",
    sections: new Set(["web-awesome-comparison"]),
  },
  {
    id: "spectrum-gen2",
    file: "spectrum-gen2.html",
    title: "Spectrum Gen2 comparison",
    summary: "Paired comparison tables and diagnostics for Spectrum Web Components Gen2.",
    sections: new Set(["spectrum-gen2-comparison"]),
  },
  {
    id: "en-reve-main",
    file: "en-reve-main.html",
    title: "En Reve main comparison",
    summary: "Contemporaneous three-system comparison cohort on En Reve main.",
    sections: new Set(["en-reve-main-comparison"]),
  },
  {
    id: "latest-main",
    file: "latest-main.html",
    title: "Latest main refresh",
    summary: "Updated main-branch refresh measurements across desktop and mobile profiles.",
    sections: new Set(["latest-main-refresh"]),
  },
  {
    id: "calendar-variants",
    file: "calendar-variants.html",
    title: "Calendar delivery variants",
    summary: "Comparison of calendar delivery strategies and lazy-loading variants.",
    sections: new Set(["calendar-delivery-variants"]),
  },
  {
    id: "latest-calendar",
    file: "latest-calendar.html",
    title: "Latest calendar variants",
    summary: "Latest dated measurements across calendar delivery variants.",
    sections: new Set(["latest-calendar-variants"]),
  },
];

// Clean generated HTML pages and public output before regenerating.
for (const entry of await readdir(project)) {
  if (entry.endsWith(".html")) await rm(resolve(project, entry), { force: true });
}
await rm(resolve(project, "public"), { recursive: true, force: true });
await mkdir(resolve(project, "public/documents"), { recursive: true });
await mkdir(resolve(project, "public/data"), { recursive: true });

const resources = new Map();
const resourceFiles = [];
// Copy only explicit document links; the viewer never exposes the repository root.
for (const match of markdown.matchAll(/\]\(([^)]+)\)/g)) {
  const href = match[1];
  if (/^(https?:|#)/.test(href)) continue;
  if (resources.has(href)) continue;
  const path = resolve(dirname(source), href);
  if (
    !path.startsWith(repo + "/") ||
    ![".md", ".json", ".txt"].includes(extname(path))
  )
    throw new Error(`Unsupported report link: ${href}`);
  const target = `documents/${relative(repo, path)}`;
  await mkdir(dirname(resolve(project, "public", target)), { recursive: true });
  await copyFile(path, resolve(project, "public", target));
  resources.set(href, `${base}${target}`);
  resourceFiles.push({ source: relative(repo, path), path: target, sha256: hash(await readFile(path)) });
}
await copyFile(source, resolve(project, "public/results.md"));

// Split canonical Markdown into preamble + top-level (##) sections while preserving source text.
const parts = markdown.split(/(?=^## )/m);
const preambleMarkdown = parts[0]?.startsWith("## ") ? "" : (parts.shift() ?? "");
const rawSections = parts.map((chunk) => {
  const match = chunk.match(/^## (.+)$/m);
  const label = match ? match[1].trim() : "Overview";
  return { id: slug(label), label, markdown: chunk };
});

// Map every section (and nested heading) to its owning chapter before rendering links.
const sectionToChapter = new Map();
const headingToChapter = new Map();
const chapterBuckets = CHAPTER_SPECS.map((spec) => ({
  ...spec,
  rawSections: [],
}));
for (const raw of rawSections) {
  const target = chapterBuckets.find((c) => c.sections.has(raw.id)) ?? chapterBuckets[0];
  target.rawSections.push(raw);
  sectionToChapter.set(raw.id, target.file);
  for (const h of raw.markdown.matchAll(/^#{2,4}\s+(.+)$/gm)) {
    headingToChapter.set(slug(h[1].trim()), target.file);
  }
}

// Keep latest Linux x86_64 results near the top of Overview if present, while keeping
// First reference comparison and Second pass measurements right on the landing page.
const activeChapters = chapterBuckets.filter((c, i) => i === 0 || c.rawSections.length > 0);
const overviewChapter = activeChapters[0];
const linuxIdx = overviewChapter.rawSections.findIndex(
  (s) => s.id === "linux-x86-64-refresh-and-en-reve-optimization-cohort-2026-12-02-2026-12-03",
);
if (linuxIdx > 0) {
  const [linuxSection] = overviewChapter.rawSections.splice(linuxIdx, 1);
  overviewChapter.rawSections.unshift(linuxSection);
}

let section = "";
let subsection = "";
let tableIndex = 0;
let currentChapterFile = "index.html";
let currentChapterTables = [];
const allTables = [];
let comparison;
const allHeadings = [];

const renderer = {
  heading(token) {
    const id = slug(token.text);
    if (token.depth === 2) {
      section = id;
      subsection = token.text;
      allHeadings.push({ id, label: token.text, file: currentChapterFile });
    }
    if (token.depth === 3) subsection = token.text;
    return `<h${token.depth} id="${id}">${this.parser.parseInline(token.tokens)}</h${token.depth}>\n`;
  },
  html(token) {
    if (/^<!-- (BEGIN|END) (SECOND PASS|DOM REVIEW|WEB AWESOME|SPECTRUM GEN2|CALENDAR VARIANTS|EN REVE MAIN|EN REVE CURRENT OVERVIEW|EN REVE CURRENT DOM|LATEST MAIN|LATEST CALENDAR) -->\s*$/.test(token.text)) return "";
    return escape(token.text);
  },
  link(token) {
    let href = resources.get(token.href) ?? token.href;
    if (href.startsWith("#")) {
      const targetId = href.slice(1);
      const targetFile = headingToChapter.get(targetId);
      if (targetFile && targetFile !== currentChapterFile) {
        href = `${base}${targetFile === "index.html" ? "" : targetFile}#${targetId}`;
      }
    }
    if (!/^(https?:|#)/.test(href) && !href.startsWith(`${base}`))
      return this.parser.parseInline(token.tokens);
    return `<a href="${escape(href)}">${this.parser.parseInline(token.tokens)}</a>`;
  },
  table(token) {
    const original = section === "first-reference-comparison";
    const id = original
      ? "reference-comparison"
      : `metric-table-${++tableIndex}`;
    const headers = token.header.map((cell) => cell.text);
    const rows = token.rows.map((row) => row.map((cell) => cell.text));
    const missing = (value) => value === "—" || value === "";
    const numeric = headers.map((_, index) =>
      rows.every(
        (row) =>
          missing(row[index]) || /^[-+]?\d[\d,]*(?:\.\d+)?$/.test(row[index]),
      ),
    );
    if (original) comparison = { headers, rows };
    const tableRecord = {
      id,
      title: subsection,
      original,
      chapter: currentChapterFile,
      caption: original && !process.env.PERF_REPORT_SOURCE ? "First reference comparison · versioned acquisitions; consult Date and Run ID" : subsection,
      headers,
      rows,
      numeric,
      html: token.rows.map((row) =>
        row.map((cell) => this.parser.parseInline(cell.tokens)),
      ),
    };
    allTables.push(tableRecord);
    currentChapterTables.push(tableRecord);
    const cell = (c, tag, scope = "", index) =>
      `<${tag}${scope}${headers[index] === "Implementation" ? ' class="implementation-column"' : ""}>${this.parser.parseInline(c.tokens)}</${tag}>`;
    const table = `<div class="table-scroll" role="region" tabindex="0" aria-label="${escape(section.replaceAll("-", " "))} table"><table><thead><tr>${token.header.map((c, i) => cell(c, "th", ' scope="col"', i)).join("")}</tr></thead><tbody>${token.rows.map((row) => `<tr>${row.map((c, i) => cell(c, i ? "td" : "th", i ? "" : ' scope="row"', i)).join("")}</tr>`).join("")}</tbody></table></div>`;
    return `<div id="${id}" class="measurement-table" data-table-id="${id}"><p class="table-instruction">Select a column heading to sort; select again to reverse. Scroll horizontally for more columns. Missing measurements stay last.</p><div id="${original ? "comparison-fallback" : id + "-fallback"}" class="table-fallback">${table}</div><div id="${original ? "comparison-interactive" : id + "-interactive"}" class="table-interactive" hidden></div><div class="table-actions" ${original ? 'id="sort-actions"' : ""} hidden><p ${original ? 'id="sort-status"' : ""} role="status" aria-live="polite">Source order · ${rows.length} rows</p><en-button ${original ? 'id="reset-sort"' : ""} variant="ghost">Reset order</en-button><en-button class="export-table" variant="ghost">Download CSV</en-button></div></div>`;
  },
};

const marked = new Marked({ renderer, gfm: true });
const renderedChapters = [];
for (const chapter of activeChapters) {
  currentChapterFile = chapter.file;
  currentChapterTables = [];
  section = "";
  subsection = chapter.title;
  const chapterMarkdown =
    chapter.id === "index"
      ? [preambleMarkdown, ...chapter.rawSections.map((s) => s.markdown)].join("\n\n")
      : `# ${chapter.title}\n\n${chapter.summary}\n\n` + chapter.rawSections.map((s) => s.markdown).join("\n\n");
  const html = marked.parse(chapterMarkdown);
  renderedChapters.push({
    id: chapter.id,
    file: chapter.file,
    title: chapter.title,
    summary: chapter.summary,
    sections: chapter.rawSections.map((s) => ({ id: s.id, label: s.label })),
    tables: currentChapterTables,
    tableCount: currentChapterTables.length,
    html,
  });
}

if (!comparison)
  throw new Error("Expected exactly one reference comparison table.");

await writeFile(
  resolve(project, "src/comparison.json"),
  JSON.stringify(comparison, null, 2) + "\n",
);
await writeFile(
  resolve(project, "src/tables.json"),
  JSON.stringify(allTables, null, 2) + "\n",
);
await writeFile(
  resolve(project, "src/chapters.json"),
  JSON.stringify(
    renderedChapters.map(({ id, file, title, tableCount, sections }) => ({
      id,
      file,
      title,
      tableCount,
      sections,
    })),
    null,
    2,
  ) + "\n",
);

const chapterHref = (file) => `${base}${file === "index.html" ? "" : file}`;
const routeMapJSON = JSON.stringify({
  base,
  sections: Object.fromEntries(headingToChapter),
}).replaceAll("<", "\\u003c");
const sourceHash = hash(markdown);

// Directory cards shown on the Overview page so readers can jump straight to any chapter.
const directoryCards = renderedChapters
  .slice(1)
  .map((c, idx) => {
    const number = String(idx + 2).padStart(2, "0");
    return `<a class="chapter-card" data-chapter-link href="${escape(chapterHref(c.file))}"><span class="chapter-card__meta"><span>${number}</span><span>${c.tableCount} ${c.tableCount === 1 ? "table" : "tables"}</span></span><strong>${escape(c.title)}</strong><span>${escape(c.summary)}</span></a>`;
  })
  .join("");

const directorySection = directoryCards
  ? `<section class="chapter-directory" aria-labelledby="chapters-heading"><h2 id="chapters-heading">Explore report chapters</h2><p>Each chapter loads only its own sections and tables so mobile browsers—including iOS Safari—stay responsive and within memory limits.</p><div class="chapter-grid">${directoryCards}</div></section>`
  : "";

for (let i = 0; i < renderedChapters.length; i++) {
  const chapter = renderedChapters[i];
  const prev = renderedChapters[i - 1];
  const next = renderedChapters[i + 1];

  await writeFile(
    resolve(project, `public/data/${chapter.id}.json`),
    JSON.stringify(chapter.tables) + "\n",
  );

  const chapterNav = renderedChapters
    .map((c, idx) => {
      const current = c.id === chapter.id;
      return `<a data-chapter-link href="${escape(chapterHref(c.file))}"${current ? ' aria-current="page"' : ""}><span>${String(idx + 1).padStart(2, "0")}</span><span class="nav-label">${escape(c.title)}</span><span class="nav-count" aria-label="${c.tableCount} tables">${c.tableCount}</span></a>`;
    })
    .join("");

  const sectionNav = chapter.sections
    .map(
      ({ id, label }, idx) =>
        `<a href="#${id}"><span>${String(idx + 1).padStart(2, "0")}</span><span class="nav-label">${escape(label)}</span></a>`,
    )
    .join("");

  const pager = `<nav class="chapter-pager" aria-label="Chapter pagination">${
    prev
      ? `<a data-chapter-link class="pager-link pager-prev" href="${escape(chapterHref(prev.file))}"><span>← Previous chapter</span><strong>${escape(prev.title)}</strong></a>`
      : `<span></span>`
  }${
    next
      ? `<a data-chapter-link class="pager-link pager-next" href="${escape(chapterHref(next.file))}"><span>Next chapter →</span><strong>${escape(next.title)}</strong></a>`
      : `<span></span>`
  }</nav>`;

  const pageTitle =
    chapter.id === "index"
      ? "Performance results · En Reve"
      : `${chapter.title} · Performance results · En Reve`;

  const articleBody =
    chapter.id === "index" ? `${chapter.html}${directorySection}` : chapter.html;

  const htmlDoc = `<!doctype html>
<html lang="en" style="color-scheme:light"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${escape(chapter.summary)}"><title>${escape(pageTitle)}</title></head>
<body><a class="skip-link" href="#content">Skip to results</a><header class="masthead"><a data-chapter-link href="${escape(chapterHref("index.html"))}" class="wordmark">En Rêve<span>Performance laboratory</span></a><a href="${base}results.md" download>Download source ↗</a></header>
<div class="page-layout"><aside><p class="eyebrow">Research / ${String(i + 1).padStart(2, "0")} of ${String(renderedChapters.length).padStart(2, "0")}</p><h2>Results &amp;<br>engineering backlog</h2><details class="nav-drawer" open><summary>Chapters &amp; sections</summary><p class="nav-group-label">Chapters</p><nav aria-label="Report chapters">${chapterNav}</nav>${sectionNav ? `<p class="nav-group-label">In this chapter</p><nav aria-label="Report sections">${sectionNav}</nav>` : ""}</details><p class="source-note">Exploratory evidence<br>Dated comparison cohorts · ${allTables.length} tables across ${renderedChapters.length} chapters</p></aside><main id="content" data-chapter-id="${chapter.id}" data-chapter-data="${escape(`${base}data/${chapter.id}.json`)}"><div class="report-label"><en-badge>${process.env.PERF_REPORT_SOURCE ? "Campaign evidence" : "Exploratory baseline"}</en-badge><span>Chapter ${i + 1} of ${renderedChapters.length} · ${chapter.tableCount} ${chapter.tableCount === 1 ? "table" : "tables"} on this page</span></div><article>${articleBody}</article>${pager}<footer>Rendered from the results document · Source <code>${sourceHash.slice(0, 12)}</code><br><a href="${base}results.md">Read the original Markdown</a></footer></main></div><script id="chapter-routes" type="application/json">${routeMapJSON}</script><script type="module" src="/src/main.js"></script></body></html>`;

  await writeFile(resolve(project, chapter.file), htmlDoc);
}

const inputNames = [
  "src/main.js",
  "src/table-data.js",
  "src/styles.css",
  "src/sticky-columns.css",
  "scripts/render.mjs",
  "scripts/deployment.mjs",
  "vite.config.js",
  "package.json",
  "package-lock.json",
];
const packageJSON = JSON.parse(await readFile(resolve(project, "package.json"), "utf8"));
for (const value of Object.values(packageJSON.dependencies)) {
  if (value.startsWith("file:")) inputNames.push(value.slice(5));
}
const inputs = await Promise.all(inputNames.map((name) => readFile(resolve(project, name))));
await writeFile(
  resolve(project, "public/source.json"),
  JSON.stringify(
    {
      source: relative(repo, source),
      sourceHash,
      basePath: base,
      buildHash: hash(Buffer.concat([Buffer.from(markdown), ...inputs, Buffer.from(JSON.stringify({ base, resourceFiles }))])),
      resourceCount: resources.size,
      resources: resourceFiles,
      chapters: renderedChapters.map(({ id, file, title, tableCount, sections }) => ({
        id,
        file,
        title,
        tableCount,
        sections: sections.map((s) => s.id),
      })),
      viewerInputs: Object.fromEntries(inputNames.map((name, i) => [relative(repo, resolve(project, name)), hash(inputs[i])])),
    },
    null,
    2,
  ) + "\n",
);
console.log(
  `Rendered ${renderedChapters.length} chapters, ${allHeadings.length} sections, ${allTables.length} sortable tables.`,
);
