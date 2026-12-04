# en-reve

An exploratory design system for creativity and collaboration tools.
Lit custom elements share token-driven styles and Signals state/interaction
primitives. The public prefix is `en-*`; packages use `@en-reve`.

## Find the right entry point

- [Handbook](https://en-reve-docs.reve-ai-0869.chatgpt.site/guides.html): using
  controls, integrating applications, designing themes, agent contracts, and
  contributor/release workflows. Source: [guides.html](apps/docs/guides.html).
- [Live examples](https://en-reve-docs.reve-ai-0869.chatgpt.site/api-examples)
  and [API reference](https://en-reve-docs.reve-ai-0869.chatgpt.site/api-reference):
  current authored demonstrations and generated public contracts.
- [Showcase](https://en-reve-docs.reve-ai-0869.chatgpt.site/showcase) and
  [Theme Review](https://en-reve-docs.reve-ai-0869.chatgpt.site/theme-review):
  assembled applications and local candidate editing/export/reopen.
- [Portable agent skills](skills/README.md): component authoring, functional/accessibility testing,
  documentation, consumption, application building and theme authoring, versioned with the source.
  Install them into your agent with `npx skills add Westbrook/en-reve`.

The documentation's live catalog is authoritative for the current inventory;
old review counts are historical. The [consumer evidence audit](plans/consumer-evidence-audit-2026-10-02.md)
records bounded examples and reusable-layer qualification. The
[support ledger](plans/support-coverage.md) records actual platform coverage and
remaining gaps. Browser automation does not establish manual assistive-technology,
physical-device or every current-minus-one browser/OS combination.

## Reference workflows

Independent SSR pages cover sign-in, settings, chat, project selection, asset
browsing and the multi-step composition. Each uses public components and explicit
application-owned state. Source disclosures, reset controls and deterministic
service scenarios support repeatable review. These examples do not provide real
authentication, messaging, model services, file-upload transport or collaboration
backends. See the [workflow contract](apps/docs/src/workflows/shared/README.md)
and [verification guide](apps/docs/tests/README.md).

The handbook is an initial four-audience documentation pass. Managed submission
and adoption infrastructure, complete offline candidate review and comprehensive
old/new version delivery remain separate product work; the local Theme Review
editor does not supply those services. See the current
[documentation delivery checkpoint](plans/documentation-skills-2026-10-02.md).

## Local development

Use Node.js 26.13.1 Current and npm 12.2.3 (`.nvmrc` and `packageManager`). Node 24.21.0 LTS is the additional supported validation line; Node types follow that minimum. Python checks use 3.14.7 (`.python-version`). After `npm ci`, run `npm run build` and
`npm run dev:docs`. The sheet is available at `http://127.0.0.1:4180/`.
The documentation build emits the static Site into the root `dist/` directory.
It prerenders the sheet and workflows with Lit SSR and Declarative Shadow DOM, then
hydrates the rendered nodes in the browser. See `packages/ssr/README.md` for the
reusable server renderer and the verified native-editing/hydration contracts.

`packages/tokens`, `packages/styles`, `packages/primitives`, and
`packages/elements` have independent builds and focused tests. See their READMEs
and the component-family test directories for verified behaviors and limits.
`plans/` retains the specialist-reviewed architecture and pattern inventory.
Start with the [review-session plan update](plans/review-session.md) for the
current contracts, remaining proposals, and next implementation work.
`tooling/` contains isolated metadata, version-policy, and evidence utilities.

`npm run test:tokens`, `npm run test:tooling`, and `npm run test:probes` cover
their respective boundaries. Browser runs need installed Playwright engines;
set `PLAYWRIGHT_BROWSERS_PATH` when using a separate browser installation.

## Consuming the packages

The `@en-reve/*` packages are no longer marked private and can be consumed as
registry-style dependencies. Before 1.0, `0.x.y` advances `x` for breaking or
deprecation changes and `y` for minor/patch changes. Stable releases use normal
SemVer, with minor deprecations and major removals. Source is licensed MIT.

The five packages are `@en-reve/tokens`, `@en-reve/styles`,
`@en-reve/primitives`, `@en-reve/elements` and `@en-reve/ssr`. They are not yet
published to the public npm registry: the coordinated breaking-change train is
still being prepared (see `plans/api-next-release.md` and
`plans/theme-next-release.md`), and versions stay at `0.1.0` until the release
draft records the final classification. Until then, consume them from a local
checkout or tarballs:

```sh
# Local checkout (npm installs file: dependencies as links)
npm install \
  @en-reve/tokens=file:../en-reve/packages/tokens \
  @en-reve/styles=file:../en-reve/packages/styles \
  @en-reve/primitives=file:../en-reve/packages/primitives \
  @en-reve/elements=file:../en-reve/packages/elements \
  @en-reve/ssr=file:../en-reve/packages/ssr

# Or from tarballs (npm copies tarball contents into node_modules).
# Tarballs land in the current directory; install them from the same directory.
npm pack --workspace @en-reve/tokens --workspace @en-reve/styles \
  --workspace @en-reve/primitives --workspace @en-reve/elements \
  --workspace @en-reve/ssr
npm install \
  @en-reve/tokens=./en-reve-tokens-0.1.0.tgz \
  @en-reve/styles=./en-reve-styles-0.1.0.tgz \
  @en-reve/primitives=./en-reve-primitives-0.1.0.tgz \
  @en-reve/elements=./en-reve-elements-0.1.0.tgz \
  @en-reve/ssr=./en-reve-ssr-0.1.0.tgz
```

Install all five in one command so npm resolves the internal `@en-reve/*`
dependencies from the same set; installing a package alone would look the
sibling package up in the registry and fail. GitHub git-URL dependencies are
not a supported consumption path for these sub-packages: npm git dependencies
install the repository root, which is the private workspace, not the published
packages. Public npm publication (`npm publish --workspaces`) is deferred to the
release draft; run `npm run test:release` and the release tooling first, then
publish with the matching version train.

In an application, register explicit `@en-reve/elements/define/<name>.js` entries
and load `@en-reve/tokens/default.css` through the application's stylesheet
pipeline. For server rendering, import `@en-reve/ssr/install.js` before element
definitions, then use `renderToString()` from `@en-reve/ssr`. See
`skills/en-reve-consume/SKILL.md` and `packages/elements/README.md`.

## Adopting the agent skills

The `skills/` directory ships seven portable skills (`en-reve-component`,
`en-reve-test`, `en-reve-accessibility`, `en-reve-document`, `en-reve-app`,
`en-reve-consume`, `en-reve-theme`). Install them into the skill directory supported by
your agent with the Vercel skills CLI — the same `npx` mechanism used for other
published skill packs:

```sh
npx skills add Westbrook/en-reve                          # all seven skills
npx skills add Westbrook/en-reve --skill en-reve-consume  # only what you need
npx skills add Westbrook/en-reve@v0.1.0                   # pin a release tag
npx skills update                                         # refresh after a release
```

The CLI detects the agent and installs non-interactively; inspect the installed files
before relying on them. Alternatively, download a skill from the documentation build
(`/guides/skills/<name>/SKILL.md`) and copy it into the skill directory supported by
your agent as `SKILL.md`. GitHub main is mutable — pin a tag or commit when recording
a release decision. See [skills/README.md](skills/README.md) for the full routing
table.
