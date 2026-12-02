# Workflow Pages (`apps/docs/src/workflow-pages`)

## Overview
Defines the shared workflow page contract, URL/preview query helpers, per-workflow `WorkflowsApp` subclasses, and thin client entry modules that register only each workflow's required custom elements before starting hydration.

## Interface
- `[definition.ts:WorkflowDefinition]` — Static workflow page contract (`id`, `pageTitle`, `heading`, `description`, `sourceTitle`, `fixtureNote`, `styles`, `source`, optional `reviewNavigation`, `create(options)`).
- `[navigation.ts:WorkflowId]` — Union type `'sso' | 'settings' | 'chat' | 'selection' | 'assets' | 'multi-step'`.
- `[navigation.ts:WorkflowPreview]` — Preview state `{ mode: Appearance; density: ThemeDensity; direction: 'ltr' | 'rtl' }`.
- `[navigation.ts:initialPreview]` — Frozen default `WorkflowPreview` (`{ mode: 'auto', density: 'comfortable', direction: 'ltr' }`).
- `[navigation.ts:workflowPages]` — Readonly 6-entry workflow route descriptor tuple (`{ id, label, path, file }`).
- `[navigation.ts:previewFromSearch]` — `(search: string) => WorkflowPreview` parsing `theme`, `density`, and `direction` query parameters.
- `[navigation.ts:searchWithPreview]` — `(search: string, preview: WorkflowPreview) => string` serializing non-default preview parameters while preserving unrelated parameters.
- `[navigation.ts:legacyWorkflowTarget]` — `(current: URL) => URL | undefined` resolving legacy `/workflows#settings` and `/workflows#chat` URLs.
- `[assets.ts:AssetsWorkflowApp]` — `WorkflowsApp` subclass for `id: 'assets'`.
- `[chat.ts:ChatWorkflowApp]` — `WorkflowsApp` subclass for `id: 'chat'`.
- `[multi-step.ts:MultiStepWorkflowApp]` — `WorkflowsApp` subclass for `id: 'multi-step'`.
- `[selection.ts:SelectionWorkflowApp]` — `WorkflowsApp` subclass for `id: 'selection'`.
- `[settings.ts:createSettingsWorkflowApp]` — `(scenarioId?, preparePalette?, preloadPalette?) => typeof WorkflowsApp` factory for settings scenario pages.
- `[settings.ts:SettingsWorkflowApp]` — Default `'explore'` `WorkflowsApp` subclass from `createSettingsWorkflowApp()`.
- `[sso.ts:SignInWorkflowApp]` — `WorkflowsApp` subclass for `id: 'sso'`.

## Invariants
- `[navigation.ts:initialPreview]` `[navigation.ts:previewFromSearch]` `[navigation.ts:searchWithPreview]` — `initialPreview` is frozen via `Object.freeze`; `previewFromSearch` constrains `mode` to `'light' | 'dark'` (else `'auto'`), `density` to `'compact' | 'spacious'` (else `'comfortable'`), and `direction` to `'rtl'` (else `'ltr'`); `searchWithPreview` omits parameters matching `initialPreview` defaults.
- `[navigation.ts:legacyWorkflowTarget]` — Redirects only when `pathname` is `'/workflows'`, `'/workflows.html'`, or `'/workflows/'` and the URI-decoded hash is `'settings'` or `'chat'`, returning `undefined` on decode errors or any other target.
- `[multi-step.ts:MultiStepWorkflowApp.definition.create]` — Increments a closure-local `key` counter on `reset()` and calls `options.requestUpdate()` so `multiStepExample(key)` remounts.
- `[settings.ts:createSettingsWorkflowApp]` `[settings-entry.ts:scenario]` `[settings-entry.ts:commands]` — Requires `scenarioId` in `settingsScenarios`; `settings-entry.ts` falls back to `'explore'` when `data-settings-scenario` is missing or unknown and suppresses rejections from non-blocking `en-command-palette` preloading.

## Side Effects
- `[assets-entry.ts:top-level]` `[chat-entry.ts:top-level]` `[multi-step-entry.ts:top-level]` `[selection-entry.ts:top-level]` `[settings-entry.ts:top-level]` `[sso-entry.ts:top-level]` — Import per-workflow `@en-reve/elements/define/*` modules and call `startWorkflowPage(...)`; `settings-entry.ts` additionally initializes a lazy `createDefinitionLoader` for `en-command-palette`, triggers non-blocking preload, and reads `data-settings-scenario` from `document.querySelector('en-workflows-app')`.
- `[chat.ts:top-level]` — Executes side-effect import `'../composable-chat-demo.js'`.

## Verification
- Run: `npm run test:workflows:core -w @en-reve/docs`
