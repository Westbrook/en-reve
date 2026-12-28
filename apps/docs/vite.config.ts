import { defineConfig } from 'vite';
import { webAppPlugin } from './scripts/web-app.mjs';
import { deploymentBase, deploymentPaths } from './scripts/deployment-paths.mjs';
import { fileURLToPath } from 'node:url';
import { litHighlighting } from './src/highlighting/vite.js';
import { minifyLitTemplates } from '../../tooling/minify/literals.mjs';
import { prepareDocs, prepareDocsPlugin } from './scripts/prepare-docs.mjs';
import { siteThemeBootPlugin } from './scripts/site-theme-boot.mjs';

export default defineConfig(async () => {
  const { apiExamplePages, settingsScenarioPages, componentPages } = await prepareDocs();
  return {
  base: deploymentBase(process.env.EN_DOCS_BASE_PATH),
  plugins: [deploymentPaths(), siteThemeBootPlugin(), webAppPlugin(), prepareDocsPlugin(), litHighlighting(), minifyLitTemplates({
    include: [new URL('./src/', import.meta.url), new URL('../../packages/', import.meta.url)],
  })],
  server: { host: '127.0.0.1', port: 4180, strictPort: true, fs: { allow: ['../..'] } },
  // Keep the highlighter's relative grammar imports adjacent in development.
  optimizeDeps: { exclude: ['microlighter'] },
  build: {
    target: 'es2022',
    rolldownOptions: {
      // Lit installs its hydration hook before evaluating LitElement. Keep that
      // native module order when selective example definitions split the graph.
      output: { strictExecutionOrder: true },
      input: {
        ...Object.fromEntries(settingsScenarioPages.map(page => [`settings-${page.id}`, fileURLToPath(new URL(page.file, import.meta.url))])),
        ...Object.fromEntries(apiExamplePages.map(page => [`api-example-${page.id}`, fileURLToPath(new URL(page.file, import.meta.url))])),
        ...Object.fromEntries(componentPages.map(page => [`component-${page.slug}`, fileURLToPath(new URL(page.file, import.meta.url))])),
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        componentsIndex: fileURLToPath(new URL('./components/index.html', import.meta.url)),
        blocks: fileURLToPath(new URL('./blocks/index.html', import.meta.url)),
        themes: fileURLToPath(new URL('./themes/index.html', import.meta.url)),
        themeStudio: fileURLToPath(new URL('./themes/studio/index.html', import.meta.url)),
        agents: fileURLToPath(new URL('./agents/index.html', import.meta.url)),
        benchmarks: fileURLToPath(new URL('./benchmarks/index.html', import.meta.url)),
        accessibility: fileURLToPath(new URL('./accessibility/index.html', import.meta.url)),
        guidesNew: fileURLToPath(new URL('./guides/index.html', import.meta.url)),
        richCapabilities: fileURLToPath(new URL('./legacy/rich-capabilities.html', import.meta.url)),
        documentScroll: fileURLToPath(new URL('./legacy/document-scroll.html', import.meta.url)),
        guides: fileURLToPath(new URL('./legacy/guides.html', import.meta.url)),
        apiReference: fileURLToPath(new URL('./legacy/api-reference.html', import.meta.url)),
        apiExamples: fileURLToPath(new URL('./legacy/api-examples.html', import.meta.url)),
        themeReview: fileURLToPath(new URL('./legacy/theme-review.html', import.meta.url)),
        themeProof: fileURLToPath(new URL('./legacy/theme-proof.html', import.meta.url)),
        themeComposition: fileURLToPath(new URL('./legacy/theme-composition.html', import.meta.url)),
        themeAuthoring: fileURLToPath(new URL('./legacy/theme-authoring.html', import.meta.url)),
        themeStates: fileURLToPath(new URL('./legacy/theme-states.html', import.meta.url)),
        themeCustomization: fileURLToPath(new URL('./legacy/theme-customization.html', import.meta.url)),
        componentPatterns: fileURLToPath(new URL('./legacy/component-patterns.html', import.meta.url)),
        showcase: fileURLToPath(new URL('./legacy/showcase.html', import.meta.url)),
        themeStudies: fileURLToPath(new URL('./legacy/theme-studies.html', import.meta.url)),
        conversation: fileURLToPath(new URL('./legacy/conversation.html', import.meta.url)),
        sticker: fileURLToPath(new URL('./legacy/index.html', import.meta.url)),
        workflows: fileURLToPath(new URL('./legacy/workflows.html', import.meta.url)),
        workflowSettings: fileURLToPath(new URL('./legacy/workflows/settings.html', import.meta.url)),
        workflowChat: fileURLToPath(new URL('./legacy/workflows/chat.html', import.meta.url)),
        workflowSelection: fileURLToPath(new URL('./legacy/workflows/selection.html', import.meta.url)),
        workflowMultiStep: fileURLToPath(new URL('./legacy/workflows/multi-step.html', import.meta.url)),
        workflowAssets: fileURLToPath(new URL('./legacy/workflows/assets.html', import.meta.url)),
      },
    },
    // Preserve native light-dark() and inherited color-scheme in syntax themes.
    // These CSS feature floors are older than our current-minus-one policy.
    cssTarget: ['chrome123', 'firefox120', 'safari17.5'],
    outDir: process.env.EN_DOCS_OUTPUT ?? '../../dist',
    emptyOutDir: true,
    sourcemap: true,
    // The package loads a finite grammar set using a variable dynamic import.
    // Include that dependency so production emits the corresponding chunks.
    dynamicImportVarsOptions: { exclude: [], include: ['**/node_modules/microlighter/**'] },
  },
  };
});
