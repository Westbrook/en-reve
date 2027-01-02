import { html, nothing, type TemplateResult } from 'lit';
import { acceptPropertyChange, acceptValueChange } from '../change-consumption.js';
import { HERO_FEATURED_THEMES } from './catalog-data.js';
import { buildCodeSampleFormats } from './code-sample.js';
import { EnSitePage, type SiteNavSection } from './shell.js';
import { compileScopedTheme } from './theme-runtime.js';

type BlockId = 'settings-form' | 'filter-toolbar' | 'confirm-dialog' | 'release-card' | 'inspector-tabs' | 'activity-composer';
type BlockView = 'preview' | 'code';

interface BlockMeta {
	readonly id: BlockId;
	readonly title: string;
	readonly summary: string;
	readonly tags: readonly string[];
	readonly imports: readonly string[];
	readonly html: string;
}

const BLOCK_VIEW_ITEMS = [
	{ value: 'preview', label: 'Preview' },
	{ value: 'code', label: 'Code' },
];

const BLOCKS: readonly BlockMeta[] = [
	{
		id: 'settings-form',
		title: 'Project Settings Form',
		summary: 'Native <form> participation via ElementInternals (FACE) with explicit save/reset controls and live FormData serialization.',
		tags: ['en-text-field', 'en-select', 'en-choice-option', 'en-slider', 'en-switch', 'en-checkbox', 'en-button-group', 'en-button'],
		imports: [
			'@en-reve/elements/define/button.js',
			'@en-reve/elements/define/button-group.js',
			'@en-reve/elements/define/checkbox.js',
			'@en-reve/elements/define/select.js',
			'@en-reve/elements/define/choice-option.js',
			'@en-reve/elements/define/slider.js',
			'@en-reve/elements/define/switch.js',
			'@en-reve/elements/define/text-field.js',
		],
		html: `<form id="project-settings">
  <en-text-field name="title" label="Publication title" value="Autumn Monograph" required></en-text-field>
  <en-select name="colorProfile" label="Color profile" value="p3">
    <en-choice-option value="srgb">sRGB (Web standard)</en-choice-option>
    <en-choice-option value="p3">Display P3 (Wide gamut)</en-choice-option>
    <en-choice-option value="cmyk">CMYK Proof</en-choice-option>
  </en-select>
  <en-slider name="quality" label="Export quality" min="50" max="100" value="92" show-value></en-slider>
  <en-switch name="autoSync" label="Sync tokens on save" checked></en-switch>
  <en-checkbox name="embedA11y" value="yes" label="Embed accessibility metadata" checked></en-checkbox>
  <en-button-group label="Form actions">
    <en-button variant="secondary" id="reset-btn">Reset</en-button>
    <en-button variant="primary" id="save-btn">Save settings</en-button>
  </en-button-group>
</form>`,
	},
	{
		id: 'filter-toolbar',
		title: 'Command & Filter Toolbar',
		summary: 'Composable search, segmented view switch, joined formatting toggles, and removable active filter tags with zero layout shift.',
		tags: ['en-text-field', 'en-segmented-control', 'en-choice-option', 'en-button-group', 'en-toggle-button', 'en-tag'],
		imports: [
			'@en-reve/elements/define/button-group.js',
			'@en-reve/elements/define/text-field.js',
			'@en-reve/elements/define/segmented-control.js',
			'@en-reve/elements/define/choice-option.js',
			'@en-reve/elements/define/tag.js',
			'@en-reve/elements/define/toggle-button.js',
		],
		html: `<section aria-label="Asset filters">
  <en-text-field type="search" label="Search assets" placeholder="Filter by token or owner…"></en-text-field>
  <en-segmented-control label="Layout view" value="grid">
    <en-choice-option value="grid">Grid</en-choice-option>
    <en-choice-option value="list">List</en-choice-option>
  </en-segmented-control>
  <en-button-group label="Status filter" joined>
    <en-toggle-button variant="secondary" pressed>Qualified</en-toggle-button>
    <en-toggle-button variant="secondary">Draft</en-toggle-button>
  </en-button-group>
</section>`,
	},
	{
		id: 'confirm-dialog',
		title: 'Destructive Confirmation Dialog',
		summary: 'Native top-layer <dialog> with typed confirmation gate, Escape dismissal, focus restoration, and live status announcement.',
		tags: ['en-dialog', 'en-button', 'en-alert', 'en-text-field'],
		imports: [
			'@en-reve/elements/define/alert.js',
			'@en-reve/elements/define/button.js',
			'@en-reve/elements/define/dialog.js',
			'@en-reve/elements/define/text-field.js',
		],
		html: `<en-button id="delete-trigger" variant="danger">Delete workspace</en-button>
<en-dialog for="delete-trigger" kind="alertdialog" label="Delete Monograph workspace?">
  <en-alert variant="warning">
    <strong>Permanent action.</strong> Deleting removes 14 unpublished drafts and local review receipts.
  </en-alert>
  <en-text-field label="Type DELETE to confirm" placeholder="DELETE"></en-text-field>
</en-dialog>`,
	},
	{
		id: 'release-card',
		title: 'Release Readiness & Share Card',
		summary: 'Composed card pairing progress telemetry, rating feedback, exception status badge, and an offline SVG QR code for device handoff.',
		tags: ['en-card', 'en-badge', 'en-progress-bar', 'en-qr-code', 'en-rating'],
		imports: [
			'@en-reve/elements/define/badge.js',
			'@en-reve/elements/define/card.js',
			'@en-reve/elements/define/progress-bar.js',
			'@en-reve/elements/define/qr-code.js',
			'@en-reve/elements/define/rating.js',
		],
		html: `<en-card>
  <div slot="header"><strong>Release v0.1.0</strong> <en-badge variant="success">Qualified</en-badge></div>
  <en-progress-bar label="Qualification coverage" value="94" max="100"></en-progress-bar>
  <en-rating label="Visual polish rating" value="5" max="5"></en-rating>
  <en-qr-code value="https://westbrook.github.io/en-reve/" label="Open En Reve preview on mobile"></en-qr-code>
</en-card>`,
	},
	{
		id: 'inspector-tabs',
		title: 'Tabbed Inspector & Accordion Panel',
		summary: 'Breadcrumbs, roving-tabindex tabs with stable hydration IDs, and expandable disclosure sections for dense creative-tool sidebars.',
		tags: ['en-breadcrumbs', 'en-tabs', 'en-tab', 'en-tab-panel', 'en-accordion', 'en-accordion-item'],
		imports: [
			'@en-reve/elements/define/accordion.js',
			'@en-reve/elements/define/accordion-item.js',
			'@en-reve/elements/define/breadcrumbs.js',
			'@en-reve/elements/define/tab.js',
			'@en-reve/elements/define/tab-panel.js',
			'@en-reve/elements/define/tabs.js',
		],
		html: `<en-breadcrumbs label="Layer path">
  <a href="#canvas">Canvas</a>
  <span aria-current="page">Hero frame</span>
</en-breadcrumbs>
<en-tabs label="Inspector panels" value="layout">
  <en-tab id="insp-tab-layout" slot="tab" value="layout">Layout</en-tab>
  <en-tab id="insp-tab-tokens" slot="tab" value="tokens">Tokens</en-tab>
  <en-tab-panel id="insp-panel-layout" slot="panel" value="layout">...</en-tab-panel>
  <en-tab-panel id="insp-panel-tokens" slot="panel" value="tokens">...</en-tab-panel>
</en-tabs>`,
	},
	{
		id: 'activity-composer',
		title: 'Team Review & Activity Composer',
		summary: 'Collaboration thread with accessible avatars and an inline review-note composer that preserves live input drafts.',
		tags: ['en-avatar', 'en-text-field', 'en-button'],
		imports: [
			'@en-reve/elements/define/avatar.js',
			'@en-reve/elements/define/button.js',
			'@en-reve/elements/define/text-field.js',
		],
		html: `<section aria-label="Review notes">
  <en-avatar name="Ada Lovelace" initials="AL" size="small"></en-avatar>
  <en-text-field label="Add review note" placeholder="Share token or contrast feedback…"></en-text-field>
  <en-button variant="primary" size="small">Post note</en-button>
</section>`,
	},
];

const VIEW_ITEMS = [
	{ value: 'grid', label: 'Grid' },
	{ value: 'list', label: 'List' },
];

const PROFILE_ITEMS = [
	{ value: 'srgb', label: 'sRGB (Web standard)' },
	{ value: 'p3', label: 'Display P3 (Wide gamut)' },
	{ value: 'cmyk', label: 'CMYK Proof' },
];

export class SiteBlocksApp extends EnSitePage {
	protected readonly activeSection: SiteNavSection = 'blocks';

	// Scoped theme across all block previews
	private blockTheme = 'default';
	private blockThemeName = '';
	private blockStyleEl?: HTMLStyleElement;
	private blockViews: Record<BlockId, BlockView> = {
		'settings-form': 'preview',
		'filter-toolbar': 'preview',
		'confirm-dialog': 'preview',
		'release-card': 'preview',
		'inspector-tabs': 'preview',
		'activity-composer': 'preview',
	};

	// Block 1 state
	private formTitle = 'Autumn Monograph';
	private formProfile = 'p3';
	private formQuality = 92;
	private formSync = true;
	private formMeta = true;
	private formLog = 'Ready — click Save settings to inspect native FormData.';

	// Block 2 state
	private filterQuery = '';
	private filterView = 'grid';
	private filterQualified = true;
	private filterDraft = false;
	private filterTags = ['WCAG AA', 'SSR/DSD', 'Tokens'];

	// Block 3 state
	private confirmOpen = false;
	private confirmInput = '';
	private confirmLog = 'Click Delete workspace to open the guarded alertdialog.';

	// Block 4 state
	private releaseRating = 5;

	// Block 5 state
	private inspectorTab = 'layout';

	// Block 6 state
	private notes: Array<{ author: string; initials: string; role: string; text: string }> = [
		{ author: 'Ada Lovelace', initials: 'AL', role: 'Design Systems', text: 'Verified 0.0000 CLS across all 180 benchmark samples.' },
		{ author: 'Grace Hopper', initials: 'GH', role: 'Accessibility', text: 'Focus restoration confirmed on modal Escape dismissal.' },
	];
	private noteDraft = '';

	disconnectedCallback() {
		this.blockStyleEl?.remove();
		this.blockStyleEl = undefined;
		super.disconnectedCallback();
	}

	private async selectBlockTheme(themeId: string) {
		this.blockTheme = themeId;
		this.requestUpdate();
		if (typeof document === 'undefined') return;
		if (themeId === 'default' && this.themeController.state.theme === 'default') {
			this.blockStyleEl?.remove();
			this.blockStyleEl = undefined;
			this.blockThemeName = '';
			this.requestUpdate();
			return;
		}
		const compiled = await compileScopedTheme(themeId, '.block-stage-scope');
		if (!this.isConnected || this.blockTheme !== themeId) return;
		if (!this.blockStyleEl) {
			this.blockStyleEl = document.createElement('style');
			this.blockStyleEl.id = 'en-blocks-stage-theme';
			document.head.append(this.blockStyleEl);
		}
		this.blockThemeName = compiled.themeName;
		this.blockStyleEl.textContent = compiled.css;
		this.requestUpdate();
	}

	private setBlockView(id: BlockId, view: BlockView) {
		this.blockViews = { ...this.blockViews, [id]: view };
		this.requestUpdate();
	}

	private renderBlockPreview(id: BlockId): TemplateResult {
		switch (id) {
			case 'settings-form':
				return html`
					<form
						class="block-form-grid"
						@submit=${(event: SubmitEvent) => {
							event.preventDefault();
							const data = new FormData(event.currentTarget as HTMLFormElement);
							const pairs = [...data.entries()].map(([k, v]) => `${k}=${JSON.stringify(String(v))}`);
							this.formLog = `FormData submitted: ${pairs.join(' · ')}`;
							this.requestUpdate();
						}}
					>
						<div class="site-grid-2">
							<en-text-field
								name="title"
								label="Publication title"
								required
								value=${this.formTitle}
								@en-change=${(e: CustomEvent<{ proposed: string }>) => acceptValueChange<string>(e, v => { this.formTitle = v; this.requestUpdate(); return v; })}
							></en-text-field>
							<en-select
								name="colorProfile"
								label="Color profile"
								.items=${PROFILE_ITEMS}
								.value=${this.formProfile}
								@en-change=${(e: CustomEvent<{ proposed: string }>) => acceptValueChange<string>(e, v => { this.formProfile = v; this.requestUpdate(); return v; })}
							></en-select>
						</div>
						<en-slider
							name="quality"
							label="Export quality"
							min="50"
							max="100"
							show-value
							.value=${this.formQuality}
							@en-change=${(e: CustomEvent<{ proposed: number }>) => acceptValueChange<number>(e, v => { this.formQuality = v; this.requestUpdate(); return v; })}
						></en-slider>
						<div style="display:flex;gap:1.25rem;flex-wrap:wrap">
							<en-switch
								name="autoSync"
								label="Sync tokens on save"
								.checked=${this.formSync}
								@en-change=${(e: CustomEvent<{ proposed: boolean }>) => acceptPropertyChange<boolean>(e, 'checked', v => { this.formSync = v; this.requestUpdate(); return v; })}
							></en-switch>
							<en-checkbox
								name="embedA11y"
								value="yes"
								label="Embed accessibility metadata"
								.checked=${this.formMeta}
								@en-change=${(e: CustomEvent<{ proposed: boolean }>) => acceptPropertyChange<boolean>(e, 'checked', v => { this.formMeta = v; this.requestUpdate(); return v; })}
							></en-checkbox>
						</div>
						<div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap">
							<span class="a11y-log" role="status" aria-live="polite" style="flex:1;min-inline-size:12rem">${this.formLog}</span>
							<en-button-group label="Settings form actions" size="small">
								<en-button variant="secondary" @click=${() => {
									this.formTitle = 'Autumn Monograph';
									this.formProfile = 'p3';
									this.formQuality = 92;
									this.formSync = true;
									this.formMeta = true;
									this.formLog = 'Settings reset to defaults.';
									this.requestUpdate();
								}}>Reset</en-button>
								<en-button variant="primary" @click=${(e: Event) => (e.currentTarget as HTMLElement).closest('form')?.requestSubmit()}>Save settings</en-button>
							</en-button-group>
						</div>
					</form>
				`;

			case 'filter-toolbar': {
				const items = [
					{ name: 'Observatory Glass Tokens', status: 'Qualified' },
					{ name: 'Sleeve Print Stamps', status: 'Qualified' },
					{ name: 'Swiss Grid Monograph', status: 'Draft' },
				].filter(item => {
					const statusOk = (this.filterQualified && item.status === 'Qualified') || (this.filterDraft && item.status === 'Draft') || (!this.filterQualified && !this.filterDraft);
					const queryOk = !this.filterQuery.trim() || item.name.toLowerCase().includes(this.filterQuery.trim().toLowerCase());
					return statusOk && queryOk;
				});
				return html`
					<div style="display:grid;gap:0.9rem">
						<div style="display:flex;gap:0.75rem;flex-wrap:wrap;align-items:flex-end;justify-content:space-between">
							<en-text-field type="search"
								label="Search assets"
								size="small"
								placeholder="Filter presets…"
								style="flex:1;min-inline-size:12rem"
								@en-input=${(e: CustomEvent<{ value?: string }>) => {
									this.filterQuery = e.detail?.value ?? '';
									this.requestUpdate();
								}}
							></en-text-field>
							<en-segmented-control
								label="Layout view"
								size="small"
								.items=${VIEW_ITEMS}
								.value=${this.filterView}
								@en-change=${(e: CustomEvent<{ proposed: string }>) => acceptValueChange<string>(e, v => { this.filterView = v; this.requestUpdate(); return v; })}
							></en-segmented-control>
							<en-button-group label="Status filters" joined size="small">
								<en-toggle-button variant="secondary" .pressed=${this.filterQualified} @en-change=${(e: CustomEvent<{ proposed: boolean }>) => acceptPropertyChange<boolean>(e, 'pressed', v => { this.filterQualified = v; this.requestUpdate(); return v; })}>Qualified</en-toggle-button>
								<en-toggle-button variant="secondary" .pressed=${this.filterDraft} @en-change=${(e: CustomEvent<{ proposed: boolean }>) => acceptPropertyChange<boolean>(e, 'pressed', v => { this.filterDraft = v; this.requestUpdate(); return v; })}>Draft</en-toggle-button>
							</en-button-group>
						</div>
						<div style="display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center">
							${this.filterTags.map(tag => html`
								<en-tag size="small" label=${tag} removable remove-label=${`Remove ${tag}`} @en-action=${() => {
									this.filterTags = this.filterTags.filter(t => t !== tag);
									this.requestUpdate();
								}}></en-tag>
							`)}
							${this.filterTags.length < 3 ? html`
								<en-button variant="ghost" size="small" @click=${() => { this.filterTags = ['WCAG AA', 'SSR/DSD', 'Tokens']; this.requestUpdate(); }}>Restore tags</en-button>
							` : nothing}
						</div>
						<div style=${this.filterView === 'grid' ? 'display:grid;grid-template-columns:repeat(auto-fit,minmax(12rem,1fr));gap:0.65rem' : 'display:grid;gap:0.45rem'}>
							${items.map(item => html`
								<div class="block-item-row">
									<strong>${item.name}</strong>
									${item.status === 'Draft'
										? html`<en-badge variant="warning">Draft</en-badge>`
										: html`<span class="block-item-meta">Qualified</span>`}
								</div>
							`)}
						</div>
					</div>
				`;
			}

			case 'confirm-dialog': {
				const ready = this.confirmInput.trim().toUpperCase() === 'DELETE';
				return html`
					<div style="display:grid;gap:0.85rem;justify-items:start">
						<en-button id="block-delete-trigger" variant="danger" @click=${() => {
							this.confirmOpen = true;
							this.confirmInput = '';
							this.confirmLog = 'Confirmation dialog open — background inert.';
							this.requestUpdate();
						}}>Delete workspace</en-button>
						<p class="a11y-log" role="status" aria-live="polite" style="inline-size:100%">${this.confirmLog}</p>
						<en-dialog
							for="block-delete-trigger"
							kind="alertdialog"
							label="Delete Monograph workspace?"
							?open=${this.confirmOpen}
							@en-change=${(e: CustomEvent<{ proposed: boolean }>) => acceptPropertyChange<boolean>(e, 'open', open => {
								this.confirmOpen = open;
								if (!open && this.confirmLog.startsWith('Confirmation')) this.confirmLog = 'Canceled — focus restored to Delete button.';
								this.requestUpdate();
								return open;
							})}
						>
							<div style="display:grid;gap:0.9rem;max-inline-size:38ch">
								<en-alert variant="warning">
									<strong>Permanent action.</strong> Deleting removes 14 unpublished drafts and local review receipts.
								</en-alert>
								<en-text-field
									label="Type DELETE to confirm"
									placeholder="DELETE"
									@en-input=${(e: CustomEvent<{ value?: string }>) => {
										this.confirmInput = e.detail?.value ?? '';
										this.requestUpdate();
									}}
								></en-text-field>
								<div style="display:flex;gap:0.5rem;justify-content:flex-end;flex-wrap:wrap">
									<en-button variant="secondary" @click=${() => {
										this.confirmOpen = false;
										this.confirmLog = 'Canceled — workspace preserved.';
										this.requestUpdate();
									}}>Cancel</en-button>
									<en-button variant="danger" ?disabled=${!ready} @click=${() => {
										this.confirmOpen = false;
										this.confirmLog = 'Confirmed deletion locally (demo only — nothing deleted).';
										this.requestUpdate();
									}}>Delete permanently</en-button>
								</div>
							</div>
						</en-dialog>
					</div>
				`;
			}

			case 'release-card':
				return html`
					<en-card style="max-inline-size:34rem">
						<div slot="header" style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap">
							<strong>Release v0.1.0 Candidate</strong>
							<en-badge variant="success">Qualified · 0.0000 CLS</en-badge>
						</div>
						<div class="block-release-grid">
							<div style="display:grid;gap:0.75rem">
								<en-progress-bar label="Qualification checks" value="94" max="100"></en-progress-bar>
								<en-rating
									label="Visual polish rating"
									.value=${this.releaseRating}
									max="5"
									@en-change=${(e: CustomEvent<{ proposed: number }>) => acceptValueChange<number>(e, v => { this.releaseRating = v; this.requestUpdate(); return v; })}
								></en-rating>
								<p style="margin:0;font-size:0.84rem;color:var(--en-color-text-muted)">
									Scan on mobile hardware to verify touch target floors, safe-area insets, and media-gated hover rules.
								</p>
							</div>
							<en-qr-code value="https://westbrook.github.io/en-reve/" label="QR code to open En Reve on mobile" size="small"></en-qr-code>
						</div>
					</en-card>
				`;

			case 'inspector-tabs':
				return html`
					<div style="display:grid;gap:0.9rem">
						<en-breadcrumbs label="Layer path">
							<a href="#block-inspector-tabs">Canvas</a>
							<a href="#block-inspector-tabs">Issue 04</a>
							<span aria-current="page">Hero Frame</span>
						</en-breadcrumbs>
						<en-tabs
							label="Inspector panels"
							.value=${this.inspectorTab}
							@en-change=${(e: CustomEvent<{ proposed: string }>) => acceptValueChange<string>(e, v => { this.inspectorTab = v; this.requestUpdate(); return v; })}
						>
							<en-tab id="block-insp-tab-layout" slot="tab" value="layout">Layout</en-tab>
							<en-tab id="block-insp-tab-tokens" slot="tab" value="tokens">Tokens</en-tab>
							<en-tab id="block-insp-tab-export" slot="tab" value="export">Export</en-tab>
							<en-tab-panel id="block-insp-panel-layout" slot="panel" value="layout">
								<en-accordion label="Layout sections" style="margin-block-start:0.75rem">
									<en-accordion-item value="grid" open>
										<span slot="heading">Baseline grid &amp; spacing</span>
										<p style="margin:0">Logical padding and 4px baseline rhythm scale cleanly with density tokens.</p>
									</en-accordion-item>
									<en-accordion-item value="constraints">
										<span slot="heading">Responsive constraints</span>
										<p style="margin:0">Container and viewport rules collapse columns cleanly down to 320px.</p>
									</en-accordion-item>
								</en-accordion>
							</en-tab-panel>
							<en-tab-panel id="block-insp-panel-tokens" slot="panel" value="tokens">
								<p style="margin:0.75rem 0 0">Active theme boundary: <code>${this.blockTheme}</code>. Optional component pins reset cleanly across full theme swaps.</p>
							</en-tab-panel>
							<en-tab-panel id="block-insp-panel-export" slot="panel" value="export">
								<p style="margin:0.75rem 0 0">Export CSS custom properties, JSON token pairs, or static SSR markup.</p>
							</en-tab-panel>
						</en-tabs>
					</div>
				`;

			case 'activity-composer':
				return html`
					<div style="display:grid;gap:0.9rem">
						<div style="display:grid;gap:0.65rem">
							${this.notes.map(note => html`
								<div class="block-note-row">
									<en-avatar name=${note.author} initials=${note.initials} size="small"></en-avatar>
									<div style="display:grid;gap:0.2rem;min-inline-size:0">
										<div style="display:flex;gap:0.5rem;align-items:baseline;flex-wrap:wrap">
											<strong style="font-size:0.88rem">${note.author}</strong>
											<span class="block-item-meta">${note.role}</span>
										</div>
										<p style="margin:0;font-size:0.88rem;color:var(--en-color-text-muted)">${note.text}</p>
									</div>
								</div>
							`)}
						</div>
						<form
							style="display:flex;gap:0.6rem;align-items:flex-end;flex-wrap:wrap"
							@submit=${(event: SubmitEvent) => {
								event.preventDefault();
								const trimmed = this.noteDraft.trim();
								if (!trimmed) return;
								this.notes = [...this.notes, { author: 'You', initials: 'YO', role: 'Reviewer', text: trimmed }];
								this.noteDraft = '';
								const field = (event.currentTarget as HTMLFormElement).querySelector<HTMLElement & { value?: string }>('en-text-field');
								if (field) field.value = '';
								this.requestUpdate();
							}}
						>
							<en-text-field
								label="Add review note"
								size="small"
								placeholder="Share token or contrast feedback…"
								style="flex:1;min-inline-size:12rem"
								@en-input=${(e: CustomEvent<{ value?: string }>) => {
									this.noteDraft = e.detail?.value ?? '';
								}}
								@en-change=${(e: CustomEvent<{ proposed: string }>) => acceptValueChange<string>(e, v => { this.noteDraft = v; return v; })}
							></en-text-field>
							<en-button variant="primary" size="small" @click=${(e: Event) => (e.currentTarget as HTMLElement).closest('form')?.requestSubmit()}>Post note</en-button>
						</form>
					</div>
				`;
		}
	}

	protected renderPage() {
		const appearance = this.themeController.state.appearance;
		return html`
			<section class="site-band" aria-labelledby="blocks-heading">
				<h1 id="blocks-heading" class="site-h1">Pattern blocks</h1>
				<p class="site-lede">
					Six copy-pasteable compositions built from En Reve custom elements with complete child registrations, native keyboard and form semantics, and scoped multi-theme previews.
				</p>

				<div class="hero-theme-rail" role="group" aria-label="Morph all block previews theme" style="margin-block-start:1.35rem">
					<span class="hero-theme-rail-label">Preview theme</span>
					${HERO_FEATURED_THEMES.map(item => html`
						<button
							type="button"
							class="hero-theme-pill"
							aria-pressed=${String(this.blockTheme === item.id)}
							@click=${() => void this.selectBlockTheme(item.id)}
						>${item.label}</button>
					`)}
				</div>
			</section>

			<section class="site-band" aria-label="Interactive UI blocks">
				<div style="display:grid;gap:2rem">
					${BLOCKS.map(block => {
						const view = this.blockViews[block.id];
						return html`
							<article id=${`block-${block.id}`} class="block-card" aria-labelledby=${`block-title-${block.id}`}>
								<div class="block-card-head">
									<div>
										<h2 id=${`block-title-${block.id}`} class="site-h3">${block.title}</h2>
										<p class="block-card-summary">${block.summary}</p>
									</div>
									<div class="block-card-controls">
										<en-segmented-control
											label=${`${block.title} view`}
											size="small"
											.items=${BLOCK_VIEW_ITEMS}
											.value=${view}
											@en-change=${(event: CustomEvent<{ proposed: string }>) => {
												acceptValueChange<string>(event, next => {
													if (next === 'preview' || next === 'code') {
														this.setBlockView(block.id, next);
													}
													return next;
												});
											}}
										></en-segmented-control>
										<button
											type="button"
											class="site-copy-btn"
											@click=${() => void this.copyText(
												`block-${block.id}`,
												buildCodeSampleFormats({ imports: block.imports, html: block.html })[this.sampleViewMode],
											)}
										>
											${this.copiedKey === `block-${block.id}` ? 'Copied' : 'Copy snippet'}
										</button>
									</div>
								</div>

								${view === 'preview'
									? html`
										<div
											class="block-stage block-stage-scope"
											data-en-theme=${this.blockThemeName || nothing}
											data-en-appearance=${appearance}
										>
											${this.renderBlockPreview(block.id)}
										</div>
									`
									: html`
										<div style="padding:1rem">
											${this.renderSampleCodeBox(
												block.id,
												{ imports: block.imports, html: block.html },
												`block-code-${block.id}`,
											)}
										</div>
									`}

								<div class="block-card-foot">
									<span class="block-item-meta">Elements:</span>
									<div class="site-chip-list">
										${block.tags.map(tag => {
											const slug = tag.replace(/^en-/, '');
											return html`<a class="site-chip-link" href=${this.href(`/components/${slug}/`)}>${slug}</a>`;
										})}
									</div>
								</div>
							</article>
						`;
					})}
				</div>
			</section>
		`;
	}
}
