import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import { isolation } from "../tools/isolation-plugin.mjs";
import { reportBase } from "./scripts/deployment.mjs";

const root = fileURLToPath(new URL(".", import.meta.url));
const chapters = JSON.parse(readFileSync(resolve(root, "src/chapters.json"), "utf8"));
const input = Object.fromEntries(
  chapters.map((chapter) => [chapter.id, resolve(root, chapter.file)]),
);

export default defineConfig({
  base: reportBase(process.env.PERF_REPORT_BASE),
  build: {
    outDir: process.env.PERF_REPORT_OUTPUT ?? "dist",
    rollupOptions: { input },
  },
  plugins: [isolation(root)],
});
