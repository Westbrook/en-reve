import "@en-reve/tokens/default.css";
import "@en-reve/elements/define/data-table.js";
import "@en-reve/elements/define/badge.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import "./styles.css";
import "./sticky-columns.css";
import stickyColumnStyles from "./sticky-columns.css?inline";
import { compareValues, csvCell } from "./table-data.js";

// Redirect legacy cross-chapter fragment deep links (e.g. /#web-awesome-comparison)
// to the chapter page that owns the target heading while preserving query params.
const routesEl = document.getElementById("chapter-routes");
if (routesEl && location.hash.length > 1) {
  const targetId = decodeURIComponent(location.hash.slice(1));
  if (!document.getElementById(targetId)) {
    try {
      const { base, sections } = JSON.parse(routesEl.textContent || "{}");
      const targetFile = sections?.[targetId];
      if (targetFile) {
        const dest = new URL(
          `${base}${targetFile === "index.html" ? "" : targetFile}`,
          location.origin,
        );
        dest.search = location.search;
        dest.hash = location.hash;
        location.replace(dest.href);
      }
    } catch {
      // Ignore malformed route metadata and stay on current page.
    }
  }
}

// Collapse the chapter drawer by default on narrow viewports so mobile readers
// land directly on the report content; desktop keeps the sticky sidebar open.
const navDrawer = document.querySelector(".nav-drawer");
if (navDrawer && window.matchMedia("(max-width: 1050px)").matches) {
  navDrawer.removeAttribute("open");
}

// Preserve optional ?progress-report query across chapter navigation links.
const params = new URLSearchParams(location.search);
const hasProgressReport = params.has("progress-report");
if (hasProgressReport) {
  for (const link of document.querySelectorAll("a[data-chapter-link]")) {
    const url = new URL(link.href);
    url.searchParams.set("progress-report", "");
    link.href = url.href.replace("progress-report=", "progress-report");
  }
  const returnLink = document.createElement("a");
  returnLink.className = "progress-return";
  returnLink.href = "http://127.0.0.1:4177";
  returnLink.textContent = "Progress Report";
  document.body.append(returnLink);
}

// The published document has the documentation site's absolute <base>. Keep
// same-page section navigation on this chapter, including its optional review query.
for (const eventName of ["click", "auxclick", "contextmenu"]) {
  document.addEventListener(
    eventName,
    (event) => {
      const anchor = event
        .composedPath()
        .find((node) => node instanceof HTMLAnchorElement);
      if (!anchor) return;
      const raw = anchor.getAttribute("href");
      const current = new URL(location.href);
      const target = new URL(anchor.href);
      const pagePath = (path) =>
        path.endsWith("/") ? path + "index.html" : path;
      if (
        raw?.startsWith("#") ||
        (target.hash &&
          target.origin === current.origin &&
          pagePath(target.pathname) === pagePath(current.pathname))
      ) {
        current.hash = raw?.startsWith("#") ? raw : target.hash;
        anchor.href = current.href;
      }
    },
    { capture: true },
  );
}

// Memory-bounded progressive table enhancement for iOS Safari & mobile browsers:
// 1. Fetch only the current chapter's table definitions (never bundle all 383 tables).
// 2. Hydrate tables lazily as they approach the viewport via IntersectionObserver.
// 3. Reclaim far-offscreen unsorted <en-data-table> shadow roots beyond MAX_ACTIVE_TABLES.
const MAX_ACTIVE_TABLES = 8;
const OFFSCREEN_RECLAIM_PX = 1400;
const collator = new Intl.Collator("en", { sensitivity: "base" });
const stickyColumnSheet = new CSSStyleSheet();
stickyColumnSheet.replaceSync(stickyColumnStyles);

const mainEl = document.getElementById("content");
const chapterDataUrl = mainEl?.dataset.chapterData;
const definitionsById = new Map();
const activeTables = new Map(); // id -> { wrapper, table, lastTouched }
const pendingHydration = new Set();

function exportTableCsv(definition, table) {
  const rows = definition.rows.map((cells, index) => ({
    id: String(index),
    cells,
  }));
  if (table?.sort) {
    const index = Number(table.sort.column);
    const direction = table.sort.direction;
    rows.sort(
      (a, b) =>
        compareValues(
          a.cells[index],
          b.cells[index],
          definition.numeric[index],
          direction,
          collator,
        ) * (direction === "descending" ? -1 : 1),
    );
  }
  const csv = [definition.headers, ...rows.map((row) => row.cells)]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n");
  const url = URL.createObjectURL(
    new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download =
    definition.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".csv";
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function dehydrateTable(id) {
  const entry = activeTables.get(id);
  if (!entry) return;
  const { wrapper, table } = entry;
  const container = wrapper.querySelector(".table-interactive");
  const fallback = wrapper.querySelector(".table-fallback");
  const actions = wrapper.querySelector(".table-actions");
  table.remove();
  if (container) {
    container.textContent = "";
    container.hidden = true;
  }
  if (fallback) fallback.hidden = false;
  if (actions) actions.hidden = true;
  activeTables.delete(id);
}

function reclaimOffscreenTables() {
  if (activeTables.size <= MAX_ACTIVE_TABLES) return;
  const vh = window.innerHeight || 844;
  const candidates = [...activeTables.entries()]
    .filter(([id, entry]) => {
      if (id === "reference-comparison") return false;
      if (entry.table.sort) return false;
      if (entry.wrapper.contains(document.activeElement)) return false;
      const rect = entry.wrapper.getBoundingClientRect();
      return rect.bottom < -OFFSCREEN_RECLAIM_PX || rect.top > vh + OFFSCREEN_RECLAIM_PX;
    })
    .sort((a, b) => a[1].lastTouched - b[1].lastTouched);

  for (const [id] of candidates) {
    if (activeTables.size <= MAX_ACTIVE_TABLES) break;
    dehydrateTable(id);
  }
}

async function hydrateTable(wrapper) {
  const id = wrapper?.dataset?.tableId;
  if (!id || activeTables.has(id) || pendingHydration.has(id)) return;
  const definition = definitionsById.get(id);
  if (!definition) return;
  pendingHydration.add(id);
  try {
    const table = document.createElement("en-data-table");
    table.id = definition.original ? "results-table" : definition.id + "-native";
    table.label = definition.title;
    table.caption = definition.caption || definition.title;
    table.mode = "all";
    table.sticky = "header";
    const widths = definition.headers.map((label, index) =>
      definition.numeric[index]
        ? Math.max(
            9,
            Math.ceil(
              Math.max(...label.split(/\s+/).map((word) => word.length)) * 0.6 +
                5,
            ),
          )
        : index === 0
          ? 15
          : 20,
    );
    table.style.setProperty(
      "--en-data-table-min-inline-size",
      `${Math.max(
        48,
        widths.reduce((sum, width) => sum + width, 0),
      )}rem`,
    );
    table.style.setProperty(
      "--en-data-table-viewport-size",
      definition.rows.length > 16 ? "36rem" : "none",
    );
    table.items = definition.rows.map((cells, index) => ({
      id: String(index),
      cells,
      html: definition.html[index],
    }));
    table.getKey = (item) => item.id;
    table.columns = definition.headers.map((label, index) => ({
      key: String(index),
      label,
      className:
        label === "Implementation" ? "implementation-column" : undefined,
      rowHeader: index === 0,
      width:
        label === "Implementation"
          ? "clamp(9rem, 30vw, 15rem)"
          : `${widths[index]}rem`,
      compare: (a, b) =>
        compareValues(
          a.cells[index],
          b.cells[index],
          definition.numeric[index],
          table.sort?.direction,
          collator,
        ),
      // HTML is rendered at build time from repository Markdown: raw HTML is escaped,
      // and links are restricted to http(s), fragments and copied evidence documents.
      renderCell: (item) =>
        unsafeHTML(
          index === 0 && item.cells[index] === "En Reve"
            ? "<strong>" + item.html[index] + "</strong>"
            : item.html[index],
        ),
    }));

    const container = wrapper.querySelector(".table-interactive");
    container.textContent = "";
    container.append(table);
    await table.updateComplete;
    table.shadowRoot.adoptedStyleSheets = [
      ...table.shadowRoot.adoptedStyleSheets,
      stickyColumnSheet,
    ];
    wrapper.querySelector(".table-fallback").hidden = true;
    container.hidden = false;
    wrapper.querySelector(".table-actions").hidden = false;

    const status = wrapper.querySelector('[role="status"]');
    table.addEventListener("en-sort", async () => {
      await table.updateComplete;
      const sort = table.sort;
      if (sort) {
        status.textContent = `${definition.headers[Number(sort.column)]} · ${sort.direction} · ${table.items.length} rows`;
      }
    });

    if (!wrapper.dataset.actionsBound) {
      wrapper.dataset.actionsBound = "true";
      wrapper
        .querySelector(".table-actions en-button")
        .addEventListener("click", () => {
          const entry = activeTables.get(id);
          if (!entry) return;
          entry.table.sort = undefined;
          status.textContent = `Source order · ${entry.table.items.length} rows`;
        });
      wrapper.querySelector(".export-table").addEventListener("click", () => {
        exportTableCsv(definition, activeTables.get(id)?.table);
      });
    }

    activeTables.set(id, { wrapper, table, lastTouched: performance.now() });
    reclaimOffscreenTables();
  } finally {
    pendingHydration.delete(id);
  }
}

async function initTables() {
  if (!chapterDataUrl) return;
  const response = await fetch(new URL(chapterDataUrl, location.origin));
  if (!response.ok) return;
  const chapterTables = await response.json();
  for (const definition of chapterTables) {
    definitionsById.set(definition.id, definition);
  }

  const wrappers = [...document.querySelectorAll(".measurement-table")];
  if (!wrappers.length) return;

  // Hydrate the primary reference comparison table immediately when present.
  const refWrapper = document.getElementById("reference-comparison");
  if (refWrapper) await hydrateTable(refWrapper);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const wrapper = entry.target;
          const id = wrapper.dataset.tableId;
          if (entry.isIntersecting) {
            const existing = activeTables.get(id);
            if (existing) existing.lastTouched = performance.now();
            else void hydrateTable(wrapper);
          }
        }
        reclaimOffscreenTables();
      },
      { rootMargin: "350px 0px" },
    );
    for (const wrapper of wrappers) observer.observe(wrapper);
  } else {
    for (const wrapper of wrappers) await hydrateTable(wrapper);
  }

  // Also hydrate on direct user interaction (e.g. keyboard focus before IO fires).
  for (const wrapper of wrappers) {
    wrapper.addEventListener(
      "pointerenter",
      () => void hydrateTable(wrapper),
      { once: true, passive: true },
    );
    wrapper.addEventListener("focusin", () => void hydrateTable(wrapper));
  }
}

void initTables();
