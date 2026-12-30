import { html, nothing } from 'lit';
import { acceptPropertyChange, acceptValueChange } from '../change-consumption.js';
import {
	BENCHMARK_METRICS,
	BENCHMARK_PROVENANCE,
	SYSTEM_BENCHMARKS,
	type BenchmarkMetricKey,
} from './benchmark-data.js';
import {
	COMPONENT_CATEGORIES,
	COMPONENT_COUNT,
	HERO_FEATURED_THEMES,
	INSPIRED_THEME_COUNT,
	ORIGINAL_THEME_COUNT,
	THEME_COUNT,
} from './catalog-data.js';
import { EnSitePage, type SiteNavSection } from './shell.js';
import { compileScopedTheme } from './theme-runtime.js';

type ThemingTier = 'systematic' | 'precision' | 'explicit';

const WORKSPACE_FORMATS = [
	{ value: 'svg', label: 'SVG' },
	{ value: 'png', label: 'PNG' },
	{ value: 'webp', label: 'WebP' },
];

const HOME_BENCH_METRICS: readonly BenchmarkMetricKey[] = [
	'desktopColdLcpMs',
	'jsBrKiB',
	'desktopInpMs',
	'mobileColdLcpMs',
];

const TIER_SNIPPETS: Record<ThemingTier, { title: string; summary: string; filename: string; code: string }> = {
	systematic: {
		title: '1. Systematic — Full Compiled Theme',
		summary: 'Resolve a complete light/dark token pair from semantic seeds. Optional component pins reset cleanly so no stale overrides leak across theme boundaries.',
		filename: 'theme.ts',
		code: `import { resolveTheme, createThemePair, emitThemePairCSS } from '@en-reve/tokens';

const pair = createThemePair({
  name: 'studio-editorial',
  light: resolveTheme({
    mode: 'light',
    density: 'comfortable',
    pins: { 'palette.accent': { colorSpace: 'srgb', components: [0.12, 0.31, 0.84] } },
  }),
  dark: resolveTheme({
    mode: 'dark',
    density: 'comfortable',
    pins: { 'palette.accent': { colorSpace: 'srgb', components: [0.55, 0.71, 1] } },
  }),
});

export const css = emitThemePairCSS(pair, { scope: 'root' });`,
	},
	precision: {
		title: '2. Precision — Partial Overrides & --en-* Hooks',
		summary: 'Override documented group or component custom properties on any container without touching unrelated tokens. Unspecified pins stay intact across nested subtrees.',
		filename: 'toolbar-scope.css',
		code: `.inspector-toolbar {
  --en-color-action: light-dark(#9a3412, #fdba74);
  --en-color-on-action: light-dark(#ffffff, #1c1008);
  --en-radius-control: 999px;
  --en-button-inline-padding: 1.2rem;
}`,
	},
	explicit: {
		title: '3. Explicit — Documented ::part() & Helpers',
		summary: 'Reach structural surfaces through public CSS Parts and native @en-reve/styles helpers without coupling to private shadow DOM internals.',
		filename: 'stamp-button.css',
		code: `en-button.home-stamp-demo::part(control) {
  border-style: dashed;
  border-width: 2px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}`,
	},
};

export class SiteHomeApp extends EnSitePage {
	protected readonly activeSection: SiteNavSection = 'home';

	// Interactive hero workbench state
	private stageTheme = 'default';
	private stageThemeName = '';
	private stageStyleEl?: HTMLStyleElement;
	private stageFormat = 'svg';
	private stageOpacity = 78;
	private stageAutoSync = true;
	private stageGridSnap = true;
	private stageProjectName = 'Monograph · Issue 04';
	private stageBold = true;
	private stageItalic = false;
	private stageTags = ['Print-ready', 'WCAG AA', 'DSD'];
	private stageExportStatus = 'Ready — 3 layers selected';

	// Interactive performance chart state
	private activeMetric: BenchmarkMetricKey = 'desktopColdLcpMs';

	// Interactive accessibility mini-lab state
	private miniRtl = false;
	private miniChecked = true;

	// Interactive 3-tier theming showcase state
	private activeTier: ThemingTier = 'systematic';

	disconnectedCallback() {
		this.stageStyleEl?.remove();
		this.stageStyleEl = undefined;
		super.disconnectedCallback();
	}

	private async selectStageTheme(themeId: string) {
		this.stageTheme = themeId;
		if (themeId === 'default') {
			this.stageThemeName = '';
			if (this.stageStyleEl) this.stageStyleEl.textContent = '';
			this.requestUpdate();
			return;
		}
		this.requestUpdate();
		if (typeof document === 'undefined') return;
		const compiled = await compileScopedTheme(themeId, '.hero-stage-scope');
		if (!this.isConnected || this.stageTheme !== themeId) return;
		if (!this.stageStyleEl) {
			this.stageStyleEl = document.createElement('style');
			this.stageStyleEl.id = 'en-hero-stage-theme';
			document.head.append(this.stageStyleEl);
		}
		this.stageThemeName = compiled.themeName;
		this.stageStyleEl.textContent = compiled.css;
		this.requestUpdate();
	}

	private renderHeroWorkbench() {
		const stageAppearance = this.themeController.state.appearance;
		return html`
			<div class="hero-workbench-wrap">
				<div class="hero-theme-rail" role="group" aria-label="Morph live workbench theme">
					<span class="hero-theme-rail-label">Morph theme</span>
					${HERO_FEATURED_THEMES.map(item => html`
						<button
							type="button"
							class="hero-theme-pill"
							aria-pressed=${String(this.stageTheme === item.id)}
							@click=${() => void this.selectStageTheme(item.id)}
						>
							${item.label}
						</button>
					`)}
				</div>

				<section
					class="hero-stage hero-stage-scope"
					data-en-theme=${this.stageThemeName || nothing}
					data-en-appearance=${stageAppearance}
					aria-label="Live interactive En Reve workbench"
				>
					<div class="hero-stage-header">
						<div class="hero-stage-title">
							<span>Canvas Inspector</span>
							<en-badge variant="accent">${this.stageTheme === 'default' ? 'en-reve' : this.stageTheme.replace(/-inspired$/, '')}</en-badge>
						</div>
						<en-segmented-control
							label="Export format"
							size="small"
							.value=${this.stageFormat}
							.items=${WORKSPACE_FORMATS}
							@en-change=${(event: CustomEvent<{ proposed: string }>) => {
								acceptValueChange<string>(event, value => {
									this.stageFormat = value;
									this.stageExportStatus = `Format switched to ${value.toUpperCase()}`;
									this.requestUpdate();
									return this.stageFormat;
								});
							}}
						></en-segmented-control>
					</div>

					<div class="hero-stage-grid">
						<div class="hero-stage-panel">
							<en-text-field
								label="Composition name"
								size="small"
								.value=${this.stageProjectName}
								@en-change=${(event: CustomEvent<{ proposed: string }>) => {
									acceptValueChange<string>(event, value => {
										this.stageProjectName = value;
										this.requestUpdate();
										return this.stageProjectName;
									});
								}}
							></en-text-field>
							<en-slider
								label="Layer opacity"
								size="small"
								min="0"
								max="100"
								show-value
								.value=${this.stageOpacity}
								@en-change=${(event: CustomEvent<{ proposed: number }>) => {
									acceptValueChange<number>(event, value => {
										this.stageOpacity = value;
										this.requestUpdate();
										return this.stageOpacity;
									});
								}}
							></en-slider>
						</div>

						<div class="hero-stage-panel">
							<en-switch
								label="Live token sync"
								size="small"
								.checked=${this.stageAutoSync}
								@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
									acceptPropertyChange<boolean>(event, 'checked', checked => {
										this.stageAutoSync = checked;
										this.requestUpdate();
										return this.stageAutoSync;
									});
								}}
							></en-switch>
							<en-checkbox
								label="Snap layers to 4px baseline"
								size="small"
								.checked=${this.stageGridSnap}
								@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
									acceptPropertyChange<boolean>(event, 'checked', checked => {
										this.stageGridSnap = checked;
										this.requestUpdate();
										return this.stageGridSnap;
									});
								}}
							></en-checkbox>
							<en-button-group label="Text emphasis" joined size="small">
								<en-toggle-button
									variant="secondary"
									.pressed=${this.stageBold}
									@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
										acceptPropertyChange<boolean>(event, 'pressed', pressed => {
											this.stageBold = pressed;
											this.requestUpdate();
											return this.stageBold;
										});
									}}
								>Bold</en-toggle-button>
								<en-toggle-button
									variant="secondary"
									.pressed=${this.stageItalic}
									@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
										acceptPropertyChange<boolean>(event, 'pressed', pressed => {
											this.stageItalic = pressed;
											this.requestUpdate();
											return this.stageItalic;
										});
									}}
								>Italic</en-toggle-button>
							</en-button-group>
						</div>

						<div class="hero-stage-panel hero-stage-panel-full">
							<en-progress-bar
								label="Render budget"
								show-label
								show-value
								value-text=${`${this.stageOpacity}% · ${this.stageFormat.toUpperCase()}`}
								.value=${this.stageOpacity}
								max="100"
							></en-progress-bar>
							<div class="hero-stage-tags">
								${this.stageTags.map(tag => html`
									<en-tag
										size="small"
										label=${tag}
										removable
										remove-label=${`Remove ${tag}`}
										@en-action=${() => {
											this.stageTags = this.stageTags.filter(item => item !== tag);
											this.stageExportStatus = `Removed tag "${tag}"`;
											this.requestUpdate();
										}}
									></en-tag>
								`)}
								${this.stageTags.length < 3 ? html`
									<en-button variant="ghost" size="small" @click=${() => {
										this.stageTags = ['Print-ready', 'WCAG AA', 'DSD'];
										this.stageExportStatus = 'Restored default tags';
										this.requestUpdate();
									}}>Restore tags</en-button>
								` : nothing}
							</div>
						</div>
					</div>

					<div class="hero-stage-footer">
						<span role="status" aria-live="polite">${this.stageExportStatus}</span>
						<en-button-group label="Stage actions" size="small">
							<en-button variant="secondary" @click=${() => {
								this.stageOpacity = 78;
								this.stageFormat = 'svg';
								this.stageAutoSync = true;
								this.stageGridSnap = true;
								this.stageExportStatus = 'Workbench reset';
								this.requestUpdate();
							}}>Reset</en-button>
							<en-button variant="primary" @click=${() => {
								this.stageExportStatus = `Prepared ${this.stageProjectName} (${this.stageFormat.toUpperCase()}, ${this.stageOpacity}%)`;
								this.requestUpdate();
							}}>Export</en-button>
						</en-button-group>
					</div>
				</section>
			</div>
		`;
	}

	private renderPerformanceBand() {
		const metric = BENCHMARK_METRICS.find(item => item.key === this.activeMetric) ?? BENCHMARK_METRICS[0];
		const sorted = SYSTEM_BENCHMARKS.toSorted((a, b) => metric.read(a) - metric.read(b));
		const maxVal = Math.max(...sorted.map(row => metric.read(row)));
		const metricItems = HOME_BENCH_METRICS.map(key => {
			const spec = BENCHMARK_METRICS.find(item => item.key === key)!;
			return { value: key, label: spec.shortLabel };
		});

		return html`
			<section class="site-band" aria-labelledby="perf-heading">
				<div class="site-section-head">
					<div>
						<h2 id="perf-heading" class="site-h2">Fast before hydration, quiet under interaction.</h2>
						<p>Benchmarked head-to-head against 8 peer React and Web Component libraries implementing the same 18-pattern creative showcase.</p>
					</div>
					<div class="site-hero-actions" style="margin-block-start:0">
						<a class="site-cta-secondary" href=${this.href('/benchmarks/')}>Interactive comparison</a>
						${this.hasPerformanceReader ? html`<a class="site-cta-secondary" href=${this.href('/performance/')}>Full 387-table report ↗</a>` : nothing}
					</div>
				</div>

				<div class="site-metrics-grid">
					<div class="site-stat-card">
						<span class="site-stat-value">352 ms</span>
						<span class="site-stat-label">Desktop Cold LCP</span>
						<span class="site-stat-note">38 components · n=7 median</span>
					</div>
					<div class="site-stat-card">
						<span class="site-stat-value">92.3 KiB</span>
						<span class="site-stat-label">JS Transfer (Brotli)</span>
						<span class="site-stat-note">+ 5.9 KiB CSS · zero framework tax</span>
					</div>
					<div class="site-stat-card">
						<span class="site-stat-value">56 ms</span>
						<span class="site-stat-label">Desktop Scripted INP</span>
						<span class="site-stat-note">-30.0% desktop INP · 224 ms mobile</span>
					</div>
					<div class="site-stat-card">
						<span class="site-stat-value">0.0000</span>
						<span class="site-stat-label">Max CLS (180 / 180 runs)</span>
						<span class="site-stat-note">Declarative Shadow DOM SSR parity</span>
					</div>
				</div>

				<div class="bench-panel">
					<div class="bench-controls">
						<div>
							<h3 class="site-h3">${metric.label}</h3>
							<p class="site-footer-meta" style="max-inline-size:none">${metric.description}</p>
						</div>
						<en-segmented-control
							size="small"
							label="Benchmark metric"
							.value=${this.activeMetric}
							.items=${metricItems}
							@en-change=${(event: CustomEvent<{ proposed: string }>) => {
								acceptValueChange<string>(event, key => {
									this.activeMetric = key as BenchmarkMetricKey;
									this.requestUpdate();
									return this.activeMetric;
								});
							}}
						></en-segmented-control>
					</div>

					<div class="bench-bars" role="list" aria-label=${`${metric.label} by design system`}>
						${sorted.map(row => {
							const value = metric.read(row);
							const scale = Math.max(0.04, value / maxVal).toFixed(4);
							return html`
								<div class="bench-row" role="listitem" data-highlight=${String(Boolean(row.highlight))}>
									<span class="bench-sys-name">${row.name}</span>
									<span class="bench-val">${value.toFixed(metric.unit === 'ms' ? 0 : 1)} ${metric.unit}</span>
									<span class="bench-sys-ver">
										<span>${row.version}</span>
										<span aria-hidden="true">·</span>
										<details class="bench-comp-details">
											<summary class="bench-comp-trigger">${row.componentCount} components</summary>
											<div class="bench-comp-panel" role="region" aria-label=${`${row.name} components`}>
												<span class="bench-comp-title">${row.name} (${row.componentCount})</span>
												<ul class="bench-comp-list">
													${row.components.map(name => html`<li>${name}</li>`)}
												</ul>
											</div>
										</details>
									</span>
									<div class="bench-bar-track" aria-hidden="true">
										<div class="bench-bar-fill" style=${`--bench-scale:${scale}`}></div>
									</div>
								</div>
							`;
						})}
					</div>

					<p class="bench-footnote">
						<span>Cohort: ${BENCHMARK_PROVENANCE.date} · ${BENCHMARK_PROVENANCE.environment}.</span>
						<span>En Reve ${BENCHMARK_PROVENANCE.enReveSamples}; peers ${BENCHMARK_PROVENANCE.peerSamples}.</span>
					</p>
				</div>
			</section>
		`;
	}

	private renderAccessibilityBand() {
		return html`
			<section class="site-band" aria-labelledby="a11y-heading">
				<div class="site-section-head">
					<div>
						<h2 id="a11y-heading" class="site-h2">Semantics owned by the platform, not bolted on.</h2>
						<p>Form association, cross-shadow ARIA, top-layer focus trapping, and user preference hooks live in the shared primitive layer.</p>
					</div>
					<a class="site-cta-secondary" href=${this.href('/accessibility/')}>Open interactive a11y labs →</a>
				</div>

				<div class="site-grid-3">
					<article class="site-card">
						<h3 class="site-h3">FACE &amp; referenceTarget</h3>
						<p>Form controls participate directly in native <code>FormData</code>, validation, and reset via <code>ElementInternals</code>, with <code>shadowRootOptions.referenceTarget</code> bridging external labels.</p>
					</article>
					<article class="site-card">
						<h3 class="site-h3">Native &lt;dialog&gt; &amp; Popover</h3>
						<p>Modals, drawers, menus, and tooltips use browser top-layer promotion, Escape dismissal, focus restoration, and scroll locking without fragile z-index stacks.</p>
					</article>
					<article class="site-card">
						<h3 class="site-h3">EditingController fidelity</h3>
						<p>Live inputs preserve IME composition, cursor selection, drafts, and pre-upgrade edits while supporting synchronous cancelable <code>en-change</code> rollbacks.</p>
					</article>
					<article class="site-card">
						<h3 class="site-h3">:focus-visible &amp; hover media</h3>
						<p>Focus rings appear for keyboard navigation without noisy mouse outlines, and every hover rule stays inside <code>@media (hover: hover)</code>.</p>
					</article>
					<article class="site-card">
						<h3 class="site-h3">RTL, contrast &amp; reduced motion</h3>
						<p>Logical CSS properties, <code>forced-colors</code> preservation, and <code>prefers-reduced-motion</code> zero-duration rules ship in every base stylesheet.</p>
					</article>
					<article class="site-card site-card-subtle">
						<h3 class="site-h3">Try it right here</h3>
						<div dir=${this.miniRtl ? 'rtl' : 'ltr'} style="display:grid;gap:0.65rem">
							<en-checkbox
								size="small"
								label="Right-to-left preview"
								.checked=${this.miniRtl}
								@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
									acceptPropertyChange<boolean>(event, 'checked', checked => {
										this.miniRtl = checked;
										this.requestUpdate();
										return this.miniRtl;
									});
								}}
							></en-checkbox>
							<en-switch
								size="small"
								label="Notifications"
								.checked=${this.miniChecked}
								@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
									acceptPropertyChange<boolean>(event, 'checked', checked => {
										this.miniChecked = checked;
										this.requestUpdate();
										return this.miniChecked;
									});
								}}
							></en-switch>
							<p style="margin:0;font-size:0.82rem;color:var(--en-color-text-muted)">
								${this.miniRtl ? 'معاينة من اليمين إلى اليسار' : 'Left-to-right text flow'} · Notifications ${this.miniChecked ? 'on' : 'off'}
							</p>
						</div>
					</article>
				</div>

				<div class="site-callout" style="margin-block-start:1.25rem">
					<strong>Verification boundary:</strong> Automated <code>axe-core</code> and multi-engine Playwright suites verify semantics, focus order, and contrast regressions, but never substitute for manual screen-reader (NVDA, VoiceOver, JAWS) acceptance.
				</div>
			</section>
		`;
	}

	private renderThemingBand() {
		return html`
			<section class="site-band" aria-labelledby="theming-heading">
				<div class="site-section-head">
					<div>
						<h2 id="theming-heading" class="site-h2">${THEME_COUNT} themes, three ways to customize</h2>
						<p>Switch full design languages (Observatory, Sleeve, Spectrum, Fluent, Radix, shadcn, Airbnb), override individual tokens, or style documented CSS parts.</p>
					</div>
					<div class="site-hero-actions" style="margin-block-start:0">
						<a class="site-cta-secondary" href=${this.href('/themes/')}>Explore ${THEME_COUNT} themes</a>
						<a class="site-cta-secondary" href=${this.href('/themes/studio/')}>Open Theme Studio</a>
					</div>
				</div>

				<en-tabs
					label="Customization tiers"
					.value=${this.activeTier}
					@en-change=${(event: CustomEvent<{ proposed: string }>) => {
						acceptValueChange<string>(event, val => {
							this.activeTier = val as ThemingTier;
							this.requestUpdate();
							return this.activeTier;
						});
					}}
				>
					${(['systematic', 'precision', 'explicit'] as const).map(key => {
						const tier = TIER_SNIPPETS[key];
						return html`
							<en-tab id=${`home-tier-tab-${key}`} slot="tab" value=${key}>${tier.title}</en-tab>
							<en-tab-panel id=${`home-tier-panel-${key}`} slot="panel" value=${key}>
								<div class="site-tabs-panel">
									<div class="site-grid-2">
										<div style="display:grid;gap:0.9rem;align-content:start">
											<h3 class="site-h3">${tier.title}</h3>
											<p style="margin:0;color:var(--en-color-text-muted)">${tier.summary}</p>
											${this.renderCodeBox(tier.filename, tier.code, `tier-${key}`)}
										</div>
										<div class="a11y-stage">
											<div
												style=${key === 'precision'
													? '--en-color-action:light-dark(#9a3412,#fdba74);--en-color-on-action:light-dark(#ffffff,#1c1008);--en-radius-control:999px;--en-button-inline-padding:1.2rem;display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center'
													: 'display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center'}
											>
												<en-button
													variant="primary"
													class=${key === 'explicit' ? 'home-stamp-demo' : ''}
												>Publish draft</en-button>
												<en-button variant="secondary">Compare tokens</en-button>
												<en-badge variant="accent">${key}</en-badge>
											</div>
											<p class="a11y-log">
												${key === 'systematic'
													? 'Full themes reset optional component pins so nested subtrees never inherit orphaned overrides.'
													: key === 'precision'
														? 'Partial overrides target only the documented variables you set — unspecified group and base tokens remain untouched.'
														: 'Public ::part(control) rules and native @en-reve/styles helpers let you style geometry without private shadow coupling.'}
											</p>
										</div>
									</div>
								</div>
							</en-tab-panel>
						`;
					})}
				</en-tabs>
			</section>
		`;
	}

	private renderAudienceBand() {
		const humanSnippet = `import '@en-reve/elements/define/button.js';
import '@en-reve/elements/define/dialog.js';

// Class and barrel imports register nothing implicitly.
// Pair with HTML, Lit, React 19, Vue, or Svelte.`;

		const agentSnippet = `npx skills add Westbrook/en-reve

# Machine-verified contracts served from this build:
# /llms.txt               (concise index + 98 .md contracts)
# /llms-full.txt          (single-file consolidated reference)
# /custom-elements.json   (CEM + SHA-256 receipt)
# /public-api.json        (verified entry points)`;

		return html`
			<section id="agent-quickstart" class="site-band" aria-labelledby="audience-heading">
				<div class="site-section-head">
					<div>
						<h2 id="audience-heading" class="site-h2">Built for developers and coding agents</h2>
						<p>Import only the elements you render, or point an agent at our skills, <code>/llms.txt</code>, and WebMCP tools.</p>
					</div>
					<a class="site-cta-secondary" href=${this.href('/agents/')}>Open Agents &amp; WebMCP hub →</a>
				</div>

				<div class="site-grid-2">
					<article class="site-card">
						<h3 class="site-h3">Explicit registration, zero lock-in</h3>
						<p>Works in plain HTML, Lit, React 19, Vue, and Svelte with synchronous cancelable <code>en-change</code> events and build-time SSR/DSD.</p>
						${this.renderCodeBox('explicit-registration.ts', humanSnippet, 'human-start')}
					</article>
					<article class="site-card">
						<h3 class="site-h3">7 skills + SHA-256 contracts</h3>
						<p>Install task-routed skills with helper scripts, or read our Custom Elements Manifest and public API graph directly.</p>
						${this.renderCodeBox('agent-setup.sh', agentSnippet, 'agent-start')}
					</article>
				</div>
			</section>
		`;
	}

	private renderEcosystemBand() {
		return html`
			<section class="site-band" aria-labelledby="ecosystem-heading">
				<div class="site-section-head">
					<div>
						<h2 id="ecosystem-heading" class="site-h2">${COMPONENT_COUNT} custom elements across ${COMPONENT_CATEGORIES.length} families</h2>
						<p>Pick any element below, or press <kbd class="site-kbd">⌘K</kbd> to jump straight to a tag, theme, or skill.</p>
					</div>
					<a class="site-cta-secondary" href=${this.href('/components/')}>Browse all ${COMPONENT_COUNT} components →</a>
				</div>

				<div class="site-grid-2">
					${COMPONENT_CATEGORIES.map(category => html`
						<article class="site-card">
							<h3 class="site-h3">${category.name} <span style="font-weight:500;color:var(--en-color-text-muted)">(${category.items.length})</span></h3>
							<div class="site-chip-list">
								${category.items.map(item => html`
									<a class="site-chip-link" href=${this.href(item.href)} title=${item.tagName}>${item.slug}</a>
								`)}
							</div>
						</article>
					`)}
				</div>
			</section>
		`;
	}

	protected renderPage() {
		const skillsCmd = 'npx skills add Westbrook/en-reve';
		return html`
			<section class="site-hero" aria-labelledby="hero-heading">
				<div>
					<h1 id="hero-heading" class="site-h1">Web-standard components you can actually theme.</h1>
					<p class="site-lede">
						${COMPONENT_COUNT} Lit and Signals custom elements with zero-CLS SSR, native form and dialog semantics, ${THEME_COUNT} compiled themes, and machine-readable contracts.
					</p>
					<div class="site-hero-actions">
						<a class="site-cta-primary" href=${this.href('/components/')}>Explore ${COMPONENT_COUNT} components</a>
						<a class="site-cta-secondary" href=${this.href('/blocks/')}>Browse pattern blocks</a>
					</div>

					<div class="site-install-bar">
						<div class="site-cmd-row">
							<div style="display:flex;align-items:center;min-inline-size:0">
								<span class="site-cmd-label">Agent</span>
								<code>${skillsCmd}</code>
							</div>
							<button type="button" class="site-copy-btn" @click=${() => void this.copyText('hero-skills', skillsCmd)}>
								${this.copiedKey === 'hero-skills' ? 'Copied' : 'Copy'}
							</button>
						</div>
					</div>

					<div class="site-hero-facts">
						<div class="site-fact">
							<strong>352 ms</strong>
							<span>Cold LCP (38 components)</span>
						</div>
						<div class="site-fact">
							<strong>0.0000 CLS</strong>
							<span>180/180 SSR/DSD samples</span>
						</div>
						<div class="site-fact">
							<strong>${THEME_COUNT} themes</strong>
							<span>Default + ${ORIGINAL_THEME_COUNT} original + ${INSPIRED_THEME_COUNT} inspired</span>
						</div>
					</div>
				</div>

				${this.renderHeroWorkbench()}
			</section>

			${this.renderPerformanceBand()}
			${this.renderAccessibilityBand()}
			${this.renderThemingBand()}
			${this.renderAudienceBand()}
			${this.renderEcosystemBand()}
		`;
	}
}
