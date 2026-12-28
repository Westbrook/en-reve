import { html, nothing, type TemplateResult } from 'lit';
import { acceptPropertyChange, acceptValueChange } from '../change-consumption.js';
import { isAppearance, type Appearance } from '../appearance.js';
import {
	INSPIRED_THEME_COUNT,
	ORIGINAL_THEME_COUNT,
	SITE_THEMES,
	THEME_COUNT,
	type SiteThemeSummary,
} from './catalog-data.js';
import { EnSitePage, type SiteNavSection } from './shell.js';
import { compileScopedTheme } from './theme-runtime.js';

type ThemeGroupFilter = 'all' | 'original' | 'inspired' | 'core';

const NEW_M3_THEME_IDS = new Set(['high-contrast', 'swiss-grid', 'terminal']);

const APPEARANCE_ITEMS = Object.freeze([
	{ value: 'auto', label: 'Auto' },
	{ value: 'light', label: 'Light' },
	{ value: 'dark', label: 'Dark' },
]);

const GROUP_FILTER_ITEMS = Object.freeze([
	{ value: 'all', label: `All (${THEME_COUNT})` },
	{ value: 'original', label: `Originals (${ORIGINAL_THEME_COUNT})` },
	{ value: 'inspired', label: `Inspired (${INSPIRED_THEME_COUNT})` },
	{ value: 'core', label: 'Core (1)' },
]);

const TIER2_ACCENT_ITEMS = Object.freeze([
	{ value: '#0f766e', label: 'Teal (#0f766e)' },
	{ value: '#9a3412', label: 'Rust (#9a3412)' },
	{ value: '#4338ca', label: 'Indigo (#4338ca)' },
	{ value: '#1e293b', label: 'Slate (#1e293b)' },
]);

const TIER2_RADIUS_ITEMS = Object.freeze([
	{ value: '0px', label: '0px (Sharp)' },
	{ value: '8px', label: '8px (Balanced)' },
	{ value: '999px', label: '999px (Pill)' },
]);

const TIER2_PADDING_ITEMS = Object.freeze([
	{ value: '0.75rem', label: 'Compact (0.75rem)' },
	{ value: '1.1rem', label: 'Standard (1.1rem)' },
	{ value: '1.55rem', label: 'Generous (1.55rem)' },
]);

const TIER1_SNIPPET = `import { createThemePair, emitThemePairCSS, resolveTheme } from '@en-reve/tokens';

// 1. Systematic: full-theme compilation resets optional component pins cleanly
const brandPair = createThemePair({
  name: 'acme-studio',
  light: resolveTheme({
    mode: 'light',
    density: 'comfortable',
    pins: { 'palette.accent': { colorSpace: 'srgb', components: [0.11, 0.34, 0.78] } },
  }),
  dark: resolveTheme({
    mode: 'dark',
    density: 'comfortable',
    pins: { 'palette.accent': { colorSpace: 'srgb', components: [0.45, 0.68, 1] } },
  }),
});

export const css = emitThemePairCSS(brandPair, { selector: ':root' });`;

const TIER2_SNIPPET = `/* 2. Precision: partial overrides preserve unspecified tokens & dark mode */
.composer-toolbar {
  --en-color-action: light-dark(#0f766e, #5eead4);
  --en-color-on-action: light-dark(#ffffff, #042f2e);
  --en-radius-control: 999px;
  --en-button-inline-padding: 1.35rem;
}`;

const TIER3_SNIPPET = `/* 3. Explicit: documented ::part() selectors + native @en-reve/styles helpers */
en-button.stamp-cta::part(control) {
  letter-spacing: 0.04em;
  text-transform: uppercase;
  border-style: dashed;
  border-width: 2px;
}`;

export class SiteThemesApp extends EnSitePage {
	protected readonly activeSection: SiteNavSection = 'themes';

	private groupFilter: ThemeGroupFilter = 'all';
	private selectedThemeId = 'observatory';
	private previewThemeName = 'observatory';
	private previewAppearance: Appearance = 'auto';
	private previewCSSExport = '';
	private previewLoading = false;
	private stageStyleEl?: HTMLStyleElement;
	private stageGen = 0;

	// Tier 2 live precision demo state (authentic documented --en-* hooks)
	private tier2Accent = '#0f766e';
	private tier2Radius = '8px';
	private tier2Padding = '1.1rem';

	// Interactive preview workbench state
	private previewTab = 'controls';
	private previewSegment = 'balanced';
	private previewSwitch = true;
	private previewSlider = 68;

	protected onClientReady() {
		const params = new URLSearchParams(location.search);
		const requested = params.get('theme');
		if (requested && SITE_THEMES.some(t => t.id === requested)) {
			this.selectedThemeId = requested;
		}
		void this.loadPreviewTheme(this.selectedThemeId);
	}

	disconnectedCallback() {
		this.stageStyleEl?.remove();
		this.stageStyleEl = undefined;
		super.disconnectedCallback();
	}

	private async loadPreviewTheme(themeId: string) {
		const gen = ++this.stageGen;
		this.selectedThemeId = themeId;
		this.previewLoading = true;
		this.requestUpdate();
		try {
			const result = await compileScopedTheme(themeId, '.themes-live-stage');
			if (gen !== this.stageGen) return;
			this.previewThemeName = result.themeName;
			this.previewCSSExport = result.css;
			if (typeof document !== 'undefined') {
				if (!this.stageStyleEl) {
					this.stageStyleEl = document.createElement('style');
					this.stageStyleEl.id = 'en-themes-gallery-preview';
					document.head.appendChild(this.stageStyleEl);
				}
				this.stageStyleEl.textContent = result.css;
			}
		} finally {
			if (gen === this.stageGen) {
				this.previewLoading = false;
				this.requestUpdate();
			}
		}
	}

	private applySelectedToWholeSite() {
		void this.themeController.apply(this.selectedThemeId, this.previewAppearance, () => this.requestUpdate());
	}

	private filteredThemes(): readonly SiteThemeSummary[] {
		if (this.groupFilter === 'all') return SITE_THEMES;
		return SITE_THEMES.filter(t => t.group === this.groupFilter);
	}

	private activeThemeMeta(): SiteThemeSummary {
		return SITE_THEMES.find(t => t.id === this.selectedThemeId) ?? SITE_THEMES[0];
	}

	private copyCompiledCSS() {
		const css = this.previewCSSExport || `/* Select a theme to compile CSS for ${this.selectedThemeId} */`;
		void this.copyText(`theme-css-${this.selectedThemeId}`, css);
	}

	protected renderPage(): TemplateResult {
		const themes = this.filteredThemes();
		const active = this.activeThemeMeta();

		return html`
			<section class="site-band" aria-labelledby="themes-page-heading">
				<h1 id="themes-page-heading" class="site-h1">One component architecture. Eighteen distinct visual languages.</h1>
				<p class="site-lede">
					Switch between WCAG AAA high-contrast systems, International Typographic Style monographs, monospace CRT terminals, refractive glass, Blue Note record sleeves, and ${INSPIRED_THEME_COUNT} third-party inspired systems—using only public tokens, <code>--en-*</code> hooks, and documented <code>::part()</code> selectors.
				</p>
				<div class="site-hero-actions" style="margin-block-start:1.35rem">
					<a class="site-cta-primary" href=${this.href(`/themes/studio/?theme=${encodeURIComponent(active.id)}`)}>Open Theme Studio</a>
					<a class="site-cta-secondary" href=${this.href('/legacy/theme-studies.html')}>Browse ${THEME_COUNT} theme studies</a>
					<a class="site-cta-secondary" href="#three-tiers">3-tier theming guide</a>
				</div>
			</section>

			<section class="site-band" aria-labelledby="live-stage-heading">
				<div class="site-section-head">
					<div>
						<h2 id="live-stage-heading" class="site-h2">${active.label}</h2>
						<p>${active.tagline}</p>
					</div>
					<div class="themes-stage-actions">
						<en-select
							id="themes-stage-appearance"
							class="site-compact-select"
							size="small"
							label="Preview stage color scheme"
							.items=${APPEARANCE_ITEMS}
							.value=${this.previewAppearance}
							@en-change=${(e: CustomEvent<{ proposed: string }>) => {
								acceptValueChange<string>(e, val => {
									if (isAppearance(val)) {
										this.previewAppearance = val;
										this.requestUpdate();
									}
									return val;
								});
							}}
						></en-select>
						<button type="button" class="site-cta-primary" @click=${() => this.applySelectedToWholeSite()}>
							Apply to whole site
						</button>
						<button type="button" class="site-cta-secondary" @click=${() => this.copyCompiledCSS()}>
							${this.copiedKey === `theme-css-${active.id}` ? 'Copied CSS' : 'Copy CSS'}
						</button>
						<a class="site-cta-secondary" href=${this.href(`/themes/studio/?theme=${encodeURIComponent(active.id)}`)}>
							Edit in Studio
						</a>
					</div>
				</div>

				<div
					class="themes-live-stage"
					data-en-theme=${this.previewThemeName}
					data-en-appearance=${this.previewAppearance}
					style=${this.previewAppearance === 'auto' ? '' : `color-scheme:${this.previewAppearance}`}
					aria-busy=${this.previewLoading ? 'true' : 'false'}
				>
					<div class="themes-stage-grid">
						<en-card>
							<div class="themes-demo-stack">
								<div class="themes-demo-row-between">
									<strong>Workspace Controls</strong>
									<code class="comp-tag-pill">${active.id}</code>
								</div>
								<en-tabs
									label="Theme preview sections"
									.value=${this.previewTab}
									@en-change=${(e: CustomEvent<{ proposed: string }>) => {
										acceptValueChange<string>(e, v => {
											this.previewTab = v;
											this.requestUpdate();
											return this.previewTab;
										});
									}}
								>
									<en-tab id="themes-tab-controls" slot="tab" value="controls">Controls</en-tab>
									<en-tab id="themes-tab-forms" slot="tab" value="forms">Forms</en-tab>
									<en-tab id="themes-tab-feedback" slot="tab" value="feedback">Feedback</en-tab>
									<en-tab-panel id="themes-panel-controls" slot="panel" value="controls">
										<div class="themes-demo-stack" style="padding-block-start:0.85rem">
											<div class="themes-demo-row">
												<en-button variant="primary">Publish</en-button>
												<en-button variant="secondary">Preview</en-button>
												<en-button variant="ghost">Inspect</en-button>
												<en-button variant="danger">Revoke</en-button>
											</div>
											<en-segmented-control
												label="Layout density"
												size="small"
												.value=${this.previewSegment}
												.items=${[
													{ value: 'compact', label: 'Compact' },
													{ value: 'balanced', label: 'Balanced' },
													{ value: 'spacious', label: 'Spacious' },
												]}
												@en-change=${(e: CustomEvent<{ proposed: string }>) => {
													acceptValueChange<string>(e, v => {
														this.previewSegment = v;
														this.requestUpdate();
														return this.previewSegment;
													});
												}}
											></en-segmented-control>
										</div>
									</en-tab-panel>
									<en-tab-panel id="themes-panel-forms" slot="panel" value="forms">
										<div class="themes-demo-stack" style="padding-block-start:0.85rem">
											<en-text-field label="Design token namespace" value="acme-studio"></en-text-field>
											<en-checkbox label="Enforce contrast gates on build" ?checked=${true}></en-checkbox>
										</div>
									</en-tab-panel>
									<en-tab-panel id="themes-panel-feedback" slot="panel" value="feedback">
										<div class="themes-demo-stack" style="padding-block-start:0.85rem">
											<en-alert variant="info">Paired light and dark tokens compile with zero runtime style thrashing.</en-alert>
											<div class="themes-demo-row">
												<en-badge variant="success">Pass</en-badge>
												<en-badge variant="warning">Review</en-badge>
												<en-badge variant="danger">Blocked</en-badge>
												<en-tag label="tokens v0.1"></en-tag>
											</div>
										</div>
									</en-tab-panel>
								</en-tabs>
							</div>
						</en-card>

						<en-card>
							<div class="themes-demo-stack">
								<div class="themes-demo-row-between">
									<strong>Interactive Parameters</strong>
									<span class="block-item-meta">${this.previewAppearance} mode</span>
								</div>
								<en-text-field label="Theme export name" value=${active.id}></en-text-field>
								<en-slider
									label="Surface contrast bias"
									min="0"
									max="100"
									show-value
									.value=${this.previewSlider}
									@en-change=${(e: CustomEvent<{ proposed: number }>) => {
										acceptValueChange<number>(e, v => {
											this.previewSlider = v;
											this.requestUpdate();
											return this.previewSlider;
										});
									}}
								></en-slider>
								<en-switch
									label="Follow system color scheme"
									.checked=${this.previewSwitch}
									@en-change=${(e: CustomEvent<{ proposed: boolean }>) => {
										acceptPropertyChange<boolean>(e, 'checked', v => {
											this.previewSwitch = v;
											this.requestUpdate();
											return this.previewSwitch;
										});
									}}
								></en-switch>
								<div class="themes-demo-row-between">
									<en-rating label="Quality check" .value=${5} max="5"></en-rating>
									<en-link href=${this.href(`/legacy/theme-studies.html?theme=${encodeURIComponent(active.id)}`)}>
										View full study →
									</en-link>
								</div>
							</div>
						</en-card>
					</div>
				</div>
			</section>

			<section class="site-band" aria-labelledby="gallery-heading">
				<div class="site-section-head">
					<div>
						<h2 id="gallery-heading" class="site-h2">All ${THEME_COUNT} compiled themes</h2>
						<p>Select any card to inspect its compiled tokens and companion rules in the live stage above.</p>
					</div>
					<en-segmented-control
						id="themes-group-filter"
						label="Filter themes by group"
						size="small"
						.items=${GROUP_FILTER_ITEMS}
						.value=${this.groupFilter}
						@en-change=${(e: CustomEvent<{ proposed: string }>) => {
							acceptValueChange<string>(e, next => {
								this.groupFilter = next as ThemeGroupFilter;
								this.requestUpdate();
								return next;
							});
						}}
					></en-segmented-control>
				</div>

				<div class="themes-card-grid">
					${themes.map(theme => {
						const selected = theme.id === this.selectedThemeId;
						const isNew = NEW_M3_THEME_IDS.has(theme.id);
						return html`
							<article
								class="theme-gallery-card ${selected ? 'is-selected' : ''}"
								data-theme-card=${theme.id}
								@click=${(event: MouseEvent) => {
									if ((event.target as HTMLElement | null)?.closest('a, button')) return;
									void this.loadPreviewTheme(theme.id);
								}}
							>
								<div class="theme-card-top">
									<span class="theme-card-group">${theme.group}</span>
									${isNew ? html`<en-badge variant="accent" size="small">New</en-badge>` : nothing}
								</div>
								<h3 class="site-h3">${theme.label}</h3>
								<p>${theme.tagline}</p>
								<div class="theme-card-actions">
									<button
										type="button"
										class="site-cta-primary theme-card-btn"
										aria-pressed=${selected ? 'true' : 'false'}
										@click=${() => void this.loadPreviewTheme(theme.id)}
									>${selected ? 'Previewing' : 'Preview'}</button>
									<a class="site-cta-secondary theme-card-btn" href=${this.href(`/themes/studio/?theme=${encodeURIComponent(theme.id)}`)}>
										Studio
									</a>
								</div>
							</article>
						`;
					})}
				</div>
			</section>

			<section id="three-tiers" class="site-band" aria-labelledby="tiers-heading">
				<div class="site-section-head">
					<div>
						<h2 id="tiers-heading" class="site-h2">Three-tier theming system</h2>
						<p>
							En Reve separates systematic compilation, precision subtree overrides, and explicit CSS Part styling so teams never couple to private shadow markup or break dark mode and forced colors.
						</p>
					</div>
				</div>

				<div class="site-grid-3">
					<article class="site-card">
						<h3 class="site-h3">1. Systematic — Full compiled themes</h3>
						<p>Compile paired light and dark token trees via <code>resolveTheme()</code> and <code>createThemePair()</code>. Full themes reset optional component pins cleanly across boundaries.</p>
						${this.renderCodeBox('theme.ts', TIER1_SNIPPET, 'tier1')}
					</article>

					<article class="site-card">
						<h3 class="site-h3">2. Precision — Partial overrides &amp; <code>--en-*</code> hooks</h3>
						<p>Tune documented tokens on any container without touching unrelated tokens. Adjust real registered properties live below:</p>
						<div class="tier2-controls">
							<en-select
								label="Action color"
								size="small"
								.items=${TIER2_ACCENT_ITEMS}
								.value=${this.tier2Accent}
								@en-change=${(e: CustomEvent<{ proposed: string }>) => acceptValueChange<string>(e, v => { this.tier2Accent = v; this.requestUpdate(); return v; })}
							></en-select>
							<en-select
								label="Control radius"
								size="small"
								.items=${TIER2_RADIUS_ITEMS}
								.value=${this.tier2Radius}
								@en-change=${(e: CustomEvent<{ proposed: string }>) => acceptValueChange<string>(e, v => { this.tier2Radius = v; this.requestUpdate(); return v; })}
							></en-select>
							<en-select
								label="Inline padding"
								size="small"
								.items=${TIER2_PADDING_ITEMS}
								.value=${this.tier2Padding}
								@en-change=${(e: CustomEvent<{ proposed: string }>) => acceptValueChange<string>(e, v => { this.tier2Padding = v; this.requestUpdate(); return v; })}
							></en-select>
						</div>
						<div
							class="tier2-live-box"
							style=${`--en-color-action:${this.tier2Accent};--en-color-on-action:#ffffff;--en-color-focus:${this.tier2Accent};--en-radius-control:${this.tier2Radius};--en-button-radius:${this.tier2Radius};--en-button-inline-padding:${this.tier2Padding};`}
						>
							<en-button variant="primary">Scoped Action</en-button>
							<en-button variant="secondary">Secondary</en-button>
						</div>
						${this.renderCodeBox('toolbar-scope.css', TIER2_SNIPPET, 'tier2')}
					</article>

					<article class="site-card">
						<h3 class="site-h3">3. Explicit — Documented <code>::part()</code> &amp; helpers</h3>
						<p>Target public CSS Parts on custom elements or apply native helper classes (<code>@en-reve/styles/buttons.css</code>, <code>table.css</code>) backed by the exact same tokens.</p>
						<div class="tier2-live-box">
							<en-button class="home-stamp-demo" variant="secondary">Dashed Stamp Part</en-button>
						</div>
						${this.renderCodeBox('stamp-part.css', TIER3_SNIPPET, 'tier3')}
					</article>
				</div>
			</section>
		`;
	}
}
