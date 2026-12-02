# Tokens Source

## Overview
Core design-token schema, value validation/CSS formatting, authored source token generation, Oklab color derivation and contrast checking, deterministic SHA-256 hashing, dependency graph resolution, customization contract registry, CSS and `@property` emission, local theme patching, companion recipe compilation, theme/theme-pair resolution, managed editor descriptors, and DOM-free single/paired review-draft editing for `@en-reve/tokens`.

## Interface
- `[index.ts:barrel]` Package entrypoint re-exporting all public token, theme, pair, patch, companion, customization, property registration, and review APIs.
- `[types.ts:TokenType]` / `[value.ts:TokenError]` Core token types (`TokenType`, `ColorValue`, `DimensionValue`, `DurationValue`, `ShadowValue`, `TokenDocument`, `TokenDefinition`, `FlatToken`, `Recipe`, `ResolvedToken`, `ResolvedGraph`, `ThemeMode`, `ThemeDensity`, `ComponentSize`, `ThemeOptions`, `ThemeDiagnostic`, `ResolvedTheme`, `EditorDescriptor`, `ThemeCSSOptions`) and value helpers (`TokenError`, `isRecord`, `finite`, `clone`, `deepFreeze`, `aliasTarget`, `cssName`, `validateValue`, `numberText`, `colorCSS`, `valueCSS`).
- `[source.ts:createSourceTokens]` `compilerVersion`, `spacingSteps`, `rhythmChoices`, `densityNames`, `palettes`, `createSourceTokens`, and frozen `sourceTokens`.
- `[graph.ts:resolveTokens]` `flattenTokens`, `tokenDocument`, `resolveTokens`, `affectedTokens`, and `restoreDerived`.
- `[color.ts:deriveAccent]` `colorFromHex`, `srgbToOklab`, `oklabToSrgb`, `gamutMapOklab`, `mixOklab`, `relativeLuminance`, `contrastRatio`, `recommendForeground`, and `deriveAccent`.
- `[derived.ts:canonicalDerivedValue]` `derivedPrecision`, `canonicalDerivedNumber`, and `canonicalDerivedValue`.
- `[recipes.ts:themeRecipes]` / `[recipe-data.ts:accentMixWeights]` / `[sizing.ts:sizingRoles]` `deriveRhythm`, `deriveInsetRadius`, `themeRecipes`, `componentSizes`, `sizeScales`, `typeScales`, `sizingRoles`, `sizingRoleCSS`, and `sizeScaleToken`.
- `[theme.ts:resolveTheme]` / `[theme-pair.ts:createThemePair]` / `[theme-pair.ts:emitThemePairCSS]` / `[scope.ts:themeScopeSelectors]` Single-theme and light/dark theme-pair resolution and CSS scoping.
- `[css.ts:emitThemeCSS]` / `[css.ts:collectThemeCSSDeclarations]` / `[patch.ts:createThemePatchPlan]` / `[patch.ts:emitThemePatchCSS]` Full and partial `@layer en.tokens` CSS emission and graph-aware local theme patching.
- `[properties.ts:createPropertyRegistrationPlan]` / `[properties.ts:emitPropertyRegistrations]` `@property` registration planning and emission.
- `[customization.ts:customizationContracts]` / `[customization-data.ts:hookDeclarations]` / `[overrides.ts:styleOverrideNames]` Static and theme-combined customization contracts (`styleCustomizationContracts`, `styleOverrideNames`, `styleStateProperties`, `styleConfigurationProperties`, `styleFamilies`, `assertThemeCustomizationProperty`, `getCustomizationContract`).
- `[authoring.ts:createThemeCompanion]` `unknownComponentHooks`, `ThemeRoleProvenance`, `validateRoleProvenance`, `ThemeCompanionRule`, `ThemeCompanionRecipe`, and `createThemeCompanion`.
- `[admin.ts:managedEditors]` / `[admin.ts:validateManagedValue]` / `[candidate.ts:createCandidate]` / `[candidate.ts:assertCandidateBase]` / `[relationships.ts:validateRenderedRelationships]` Managed editor descriptors, review candidate packaging, and rendered contrast relationship validation.
- `[review-draft.ts:createReviewDraft]` / `[review-draft.ts:reopenReviewDraft]` / `[review-pair.ts:exportThemeReviewPair]` / `[review-pair.ts:reopenThemeReviewPair]` DOM-free review draft and paired review envelope workflows.
- `[hash.ts:hashValue]` `stableStringify`, `sha256`, and `hashValue`.
- Subdirectories:
  - `companion`: [./companion/EGM.md](./companion/EGM.md) - Companion presentation target maps and CSS rendering definitions for documented component Parts and native CSS helper recipes.

## Invariants
- `[graph.ts:flattenTokens]` / `[graph.ts:resolveTokens]` Enforce the 9 allowed `TokenType`s, lowercase kebab-case names (excluding `__proto__`/`constructor`/`prototype`), unique `cssName` mappings, acyclic references, alias type matching, declared recipe dependencies, and 12-significant-digit canonicalization (`[derived.ts:canonicalDerivedNumber]`).
- `[customization.ts:assertThemeCustomizationProperty]` Forbids theme tokens or resets from claiming inheritance-preserving configuration or mechanical properties.
- `[css.ts:collectThemeCSSDeclarations]` / `[patch.ts:createThemePatchPlan]` Full mode resets unpinned optional `component.*` tokens and unset `styleOverrideNames` to `initial`; partial/patch mode preserves unspecified pins, verifies `baseSourceHash` (`[patch.ts:emitThemePatchCSS]`), and forbids `colorScheme` or clearing tokens with active dependents.
- `[theme-pair.ts:createThemePair]` / `[theme-pair.ts:emitThemePairCSS]` Requires matching density, `compilerVersion`, sorted token IDs, per-token types, and `cssName`s between light and dark branches; joins only reference-free differing color tokens into `light-dark()`.
- `[properties.ts:validateDefinition]` / `[properties.ts:canonicalTypedDefinition]` Excludes `component.*` and `layout.prose-max` from canonical typed registrations and sources canonical initial values from the default baseline theme.
- `[authoring.ts:createThemeCompanion]` Enforces schemaVersion 1, plain objects without prototype keys, registered targets/presentations, and resets `--en-companion-<name>-<mode>` to `initial` on every `:where([data-en-theme])` boundary.
- `[review-draft.ts:reopenReviewDraft]` / `[review-pair.ts:reopenThemeReviewPair]` Enforce byte/history/edit limits (8 MiB / 16 MiB, 100 undo steps, 1000 edits), compiler version match, and recomputed artifact/candidate integrity.
- `[value.ts:validateValue]` / `[color.ts:mixOklab]` / `[color.ts:contrastRatio]` Validate bounded sRGB `[0, 1]` channels, finite dimensions/durations, opaque backgrounds for contrast/mixing, and throw typed `TokenError` codes on violation.

## Side Effects
- `[properties.ts:baseline]` Lazily populates and caches a module-level baseline `ResolvedTheme` singleton on first typed canonical definition lookup.
- `[review-draft.ts:modelStates]` Registers created `ThemeReviewDraft` instances in a module-level `WeakMap` for incremental prefix reuse in `reopenReviewDraft`; `[review-draft.ts:model]` mutators update instance-local draft history and caches.
- `[value.ts:deepFreeze]` Mutates object graphs in place via recursive `Object.freeze`.

## Verification
- Run: `npm test -w @en-reve/tokens`
