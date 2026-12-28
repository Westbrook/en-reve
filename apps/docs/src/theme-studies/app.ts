import { LitElement, html, nothing } from 'lit';
import { Signal } from 'signal-polyfill';
import { SignalController } from '@en-reve/primitives/interactions/signal-controller.js';
import { skipLinkTemplate } from '@en-reve/primitives/templates/navigation.js';
import { acceptValueChange } from '../change-consumption.js';
import { appearanceItems, isAppearance, type Appearance } from '../appearance.js';
import { resolvePreviewPair } from '../preview-theme.js';
import { attachDocumentTheme, type DocumentTheme } from '../theme-review/document-theme.js';
import type { ReviewWorkspace } from '../theme-review/workspace.js';
import { presetItems, loadPreset } from '../showcase/presets.js';
import { themeStudies, themeStudyMap } from './studies.js';

export class ThemeStudiesApp extends LitElement {
	private revision = new Signal.State(0);
	private observer = new SignalController(this, () => this.revision.get());
	private baseline = resolvePreviewPair({ name: 'theme-studies', density: 'comfortable' });
	private documentTheme?: DocumentTheme;
	private workspace?: ReviewWorkspace;
	private selectedTheme = 'observatory';
	private appearance: Appearance = 'auto';
	private direction: 'ltr' | 'rtl' = 'ltr';
	private flagged = false;
	private themeError = '';
	private generation = 0;

	private touch() { this.revision.set(this.revision.get() + 1); this.requestUpdate(); }

	href(path: string) { return path + (this.flagged ? '?progress-report' : ''); }

	showcaseHref() {
		const params = new URLSearchParams();
		if (this.selectedTheme !== 'default') params.set('theme', this.selectedTheme);
		if (this.appearance !== 'auto') params.set('appearance', this.appearance);
		if (this.flagged) params.set('progress-report', '');
		const qs = params.toString();
		return `/legacy/showcase.html${qs ? `?${qs}` : ''}`;
	}

	protected createRenderRoot() { return this; }

	connectedCallback() {
		super.connectedCallback();
		if (this.hasUpdated) this.connect();
	}

	protected firstUpdated() { this.connect(); }
	protected updated() { this.documentTheme?.refresh(); }

	disconnectedCallback() {
		this.documentTheme?.disconnect();
		this.documentTheme = undefined;
		super.disconnectedCallback();
	}

	private connect() {
		this.documentTheme ??= attachDocumentTheme({ root: this });
		const parameters = new URLSearchParams(location.search);
		this.flagged = parameters.has('progress-report');
		const appearance = parameters.get('appearance');
		if (appearance && isAppearance(appearance)) this.appearance = appearance;
		const theme = parameters.get('theme');
		const initial = theme && themeStudyMap.has(theme) ? theme : 'observatory';
		void this.chooseTheme(initial, false);
	}

	private syncURL() {
		if (typeof history === 'undefined') return;
		const params = new URLSearchParams(location.search);
		params.set('theme', this.selectedTheme);
		if (this.appearance === 'auto') params.delete('appearance');
		else params.set('appearance', this.appearance);
		const qs = params.toString();
		history.replaceState(null, '', `${location.pathname}${qs ? `?${qs}` : ''}${location.hash}`);
	}

	private paint() {
		this.documentTheme?.apply(this.workspace?.presentation ?? this.baseline, {
			appearance: this.appearance,
			direction: this.direction,
		});
	}

	private async chooseTheme(id: string, updateUrl = true) {
		const generation = ++this.generation;
		this.selectedTheme = id;
		this.themeError = '';
		if (updateUrl) this.syncURL();
		if (id === 'default') {
			this.workspace = undefined;
			this.paint();
			this.touch();
			return;
		}
		this.touch();
		try {
			const preset = await loadPreset(id);
			if (generation !== this.generation || !this.isConnected) return;
			this.workspace = preset.workspace;
			this.themeError = '';
			this.paint();
			this.touch();
		} catch (error) {
			if (generation !== this.generation) return;
			this.themeError = error instanceof Error ? error.message : 'Theme unavailable.';
			this.touch();
		}
	}

	render() {
		void this.observer;
		const study = themeStudyMap.get(this.selectedTheme) ?? themeStudies[0];
		return html`
			<div class="studies-page">
				${skipLinkTemplate({ href: '#theme-studies', label: 'Skip to theme studies' })}
				<header class="site-header">
					<a class="wordmark" href=${this.href('/legacy/')} aria-label="en-reve sticker sheet"><span class="mark" aria-hidden="true">en</span><span>en-reve</span></a>
					<div class="header-context"><span>Design system</span><en-badge class="version">0.1.0 · design review</en-badge></div>
					<nav class="header-context" aria-label="Documentation pages">
						<a href=${this.href('/')}>New docs</a>
						<a href=${this.href('/legacy/')}>Sticker sheet</a>
						<a href=${this.href('/legacy/showcase.html')}>Showcase</a>
						<a href=${this.href('/legacy/theme-studies.html')} aria-current="page">Theme Studies</a>
						<a href=${this.href('/legacy/workflows')}>Workflows</a>
						<a href=${this.href('/legacy/theme-review')}>Theme Review</a>
						<a href=${this.href('/legacy/api-reference')}>API reference</a>
						<a href=${this.href('/legacy/guides.html')}>Handbook</a>
					</nav>
				</header>
				<main id="theme-studies" class="studies-main" tabindex="-1">
					<div class="studies-intro">
						<div>
							<h1>Theme Studies</h1>
							<p>Fifteen bespoke interfaces — one crafted specifically for each en-reve theme — built from the same custom elements and shaped through tokens and companion presentations.</p>
						</div>
						<a href=${this.showcaseHref()}>Open ${study.name} in Showcase →</a>
					</div>

					<section class="studies-controls" aria-label="Theme study controls">
						<div class="studies-controls-row">
							<en-select label="Theme study" .value=${this.selectedTheme} .items=${presetItems}
								@en-change=${(event: Event) => acceptValueChange<string>(event, value => { void this.chooseTheme(value); return this.selectedTheme; })}></en-select>
							<en-segmented-control label="Appearance" .value=${this.appearance} .items=${appearanceItems}
								@en-change=${(event: Event) => acceptValueChange<string>(event, value => { if (isAppearance(value)) { this.appearance = value; this.syncURL(); this.paint(); this.touch(); } return this.appearance; })}></en-segmented-control>
							<en-select label="Reading direction" .value=${this.direction} .items=${[{ value: 'ltr', label: 'Left to right' }, { value: 'rtl', label: 'Right to left' }]}
								@en-change=${(event: Event) => acceptValueChange<string>(event, value => { if (value === 'ltr' || value === 'rtl') { this.direction = value; this.paint(); this.touch(); } return this.direction; })}></en-select>
						</div>
						<div class="studies-rail" role="group" aria-label="All 15 theme studies">
							${themeStudies.map(item => html`
								<button type="button" class="studies-pill" aria-pressed=${String(item.id === this.selectedTheme)} @click=${() => void this.chooseTheme(item.id)}>
									${item.name}
								</button>
							`)}
						</div>
						${this.themeError ? html`<en-alert variant="danger">${this.themeError}</en-alert>` : nothing}
					</section>

					<section aria-label=${`${study.name} reference UI`}>
						<div class="studies-stage-header">
							<div>
								<h2 class="studies-stage-title">${study.title}</h2>
								<p class="studies-stage-summary">${study.summary} <span class="studies-stage-kicker">(${study.kicker})</span></p>
							</div>
						</div>
					</section>

					${study.render()}
				</main>
			</div>
		`;
	}
}
