import { html, nothing, type TemplateResult } from 'lit';
import { emitThemeCSS, emitThemePairCSS, type ThemeDensity, type ThemeMode } from '@en-reve/tokens';
import { acceptValueChange } from '../change-consumption.js';
import { isAppearance, type Appearance } from '../appearance.js';
import { presetCompanion } from '../theme-review/companion.js';
import { managedTokenEditorTemplate } from '../theme-review/editor.js';
import { openFileWithPicker, saveTextWithPicker, supportsFileSystemAccess, type FileSystemFileHandleLike } from '../theme-review/file-system-access.js';
import { createReviewWorkspace, type ReviewWorkspace } from '../theme-review/workspace.js';
import { loadPreset } from '../showcase/presets.js';
import { SITE_THEMES, THEME_COUNT } from './catalog-data.js';
import { EnSitePage, type SiteNavSection } from './shell.js';

const COORDINATED_SHORTCUTS = [
	{ id: 'palette.accent', label: 'Accent seed' },
	{ id: 'palette.canvas', label: 'Canvas' },
	{ id: 'palette.surface', label: 'Surface' },
	{ id: 'palette.text', label: 'Text ink' },
	{ id: 'radius.control', label: 'Control radius' },
	{ id: 'rhythm.base', label: 'Layout rhythm' },
] as const;

const STARTING_PRESET_ITEMS = Object.freeze(
	SITE_THEMES.map(t => ({ value: t.id, label: t.label })),
);

const EDIT_MODE_ITEMS = Object.freeze([
	{ value: 'light', label: 'Light' },
	{ value: 'dark', label: 'Dark' },
]);

const DENSITY_ITEMS = Object.freeze([
	{ value: 'compact', label: 'Compact' },
	{ value: 'comfortable', label: 'Comfortable' },
	{ value: 'spacious', label: 'Spacious' },
]);

const APPEARANCE_ITEMS = Object.freeze([
	{ value: 'auto', label: 'Auto' },
	{ value: 'light', label: 'Light' },
	{ value: 'dark', label: 'Dark' },
]);

export class SiteThemeStudioApp extends EnSitePage {
	protected readonly activeSection: SiteNavSection = 'themes';

	private workspace: ReviewWorkspace = createReviewWorkspace();
	private presetId = 'default';
	private selectedToken = 'palette.accent';
	private tokenSearch = '';
	private previewAppearance: Appearance = 'auto';
	private editorError = '';
	private editorResetRevision = 0;
	private statusMessage = `Editing local draft. Pick any of the ${THEME_COUNT} themes as a starting point or export CSS/JSON.`;
	private fsAvailable = false;
	private fsBusy = false;
	private fileHandle?: FileSystemFileHandleLike;
	private stageStyleEl?: HTMLStyleElement;
	private loadGen = 0;

	private get draft() {
		return this.workspace.draft;
	}

	protected onClientReady() {
		this.fsAvailable = supportsFileSystemAccess(window);
		const params = new URLSearchParams(location.search);
		const requested = params.get('theme');
		if (requested && requested !== 'default' && SITE_THEMES.some(t => t.id === requested)) {
			void this.loadStartingPreset(requested);
		} else {
			this.syncStageCSS();
			this.requestUpdate();
		}
	}

	disconnectedCallback() {
		this.stageStyleEl?.remove();
		this.stageStyleEl = undefined;
		super.disconnectedCallback();
	}

	private async loadStartingPreset(id: string) {
		const gen = ++this.loadGen;
		this.presetId = id;
		this.editorError = '';
		if (id === 'default') {
			this.workspace = createReviewWorkspace();
			this.editorResetRevision++;
			this.statusMessage = 'Loaded En Reve Default baseline.';
			this.syncStageCSS();
			this.requestUpdate();
			return;
		}
		this.statusMessage = `Loading ${id}…`;
		this.requestUpdate();
		try {
			const loaded = await loadPreset(id);
			if (gen !== this.loadGen) return;
			this.workspace = loaded.workspace;
			this.editorResetRevision++;
			this.statusMessage = `Loaded ${id} pair (${Object.keys(this.draft.theme.tokens).length} tokens).`;
			this.syncStageCSS();
			this.requestUpdate();
		} catch (error) {
			if (gen !== this.loadGen) return;
			this.editorError = error instanceof Error ? error.message : 'Unable to load preset.';
			this.requestUpdate();
		}
	}

	private compileDraftCSS(selector = '.studio-live-stage'): string {
		const presentation = this.workspace.presentation;
		const baseCss = 'light' in presentation
			? emitThemePairCSS(presentation, { selector })
			: emitThemeCSS(presentation, { selector });
		return baseCss + (presetCompanion(presentation)?.css ?? '');
	}

	private syncStageCSS() {
		if (typeof document === 'undefined') return;
		if (!this.stageStyleEl) {
			this.stageStyleEl = document.createElement('style');
			this.stageStyleEl.id = 'en-theme-studio-stage';
			document.head.appendChild(this.stageStyleEl);
		}
		this.stageStyleEl.textContent = this.compileDraftCSS('.studio-live-stage');
	}

	private mutate(action: () => boolean | void, message: string, resetInputs = false) {
		try {
			action();
			this.editorError = '';
			if (resetInputs) this.editorResetRevision++;
			this.statusMessage = message;
			this.syncStageCSS();
		} catch (error) {
			this.editorError = error instanceof Error ? error.message : 'Unable to apply token change.';
		}
		this.requestUpdate();
	}

	private buildExportJSON(): string {
		const presentation = this.workspace.presentation;
		return JSON.stringify({
			schemaVersion: 1,
			exportedFrom: '/themes/studio/',
			startingPreset: this.presetId,
			name: presentation.name,
			mode: this.draft.theme.mode,
			density: this.draft.theme.density,
			pins: this.draft.theme.pins,
			css: this.compileDraftCSS(':root'),
		}, null, 2) + '\n';
	}

	private downloadText(filename: string, contents: string, mime: string) {
		const blob = new Blob([contents], { type: mime });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = filename;
		a.click();
		URL.revokeObjectURL(url);
	}

	private async saveToFileSystem(saveAs: boolean) {
		if (!this.fsAvailable || this.fsBusy) return;
		this.fsBusy = true;
		this.requestUpdate();
		try {
			const result = await saveTextWithPicker(window, {
				text: this.buildExportJSON(),
				suggestedName: `${this.presetId}-studio-theme.json`,
				handle: saveAs ? undefined : this.fileHandle,
			});
			if (result) {
				this.fileHandle = result.handle;
				this.statusMessage = `Saved ${result.name} via File System Access API.`;
			}
		} catch (error) {
			this.editorError = error instanceof Error ? error.message : 'Save failed.';
		} finally {
			this.fsBusy = false;
			this.requestUpdate();
		}
	}

	private async openFromFileSystem() {
		if (!this.fsAvailable || this.fsBusy) return;
		this.fsBusy = true;
		this.requestUpdate();
		try {
			const opened = await openFileWithPicker(window);
			if (!opened) return;
			const raw = await opened.file.text();
			const parsed = JSON.parse(raw) as { startingPreset?: string; pins?: Record<string, unknown> };
			if (parsed.startingPreset && SITE_THEMES.some(t => t.id === parsed.startingPreset)) {
				await this.loadStartingPreset(parsed.startingPreset);
			}
			if (parsed.pins && typeof parsed.pins === 'object') {
				this.mutate(() => {
					for (const [id, value] of Object.entries(parsed.pins!)) {
						try { this.workspace.edit(draft => draft.setToken(id, value)); } catch { /* skip non-managed pin */ }
					}
				}, `Loaded studio draft from ${opened.file.name}.`, true);
			}
			this.fileHandle = opened.handle;
		} catch (error) {
			this.editorError = error instanceof Error ? error.message : 'Open failed.';
		} finally {
			this.fsBusy = false;
			this.requestUpdate();
		}
	}

	private tokenOptions() {
		const q = this.tokenSearch.trim().toLowerCase();
		const tokens = Object.values(this.draft.theme.tokens);
		const matches = tokens.filter(t => !q || `${t.id} ${t.description}`.toLowerCase().includes(q));
		if (!matches.some(t => t.id === this.selectedToken) && this.draft.theme.tokens[this.selectedToken]) {
			matches.unshift(this.draft.theme.tokens[this.selectedToken]);
		}
		return matches.slice(0, 120);
	}

	protected renderPage(): TemplateResult {
		const theme = this.draft.theme;
		const token = theme.tokens[this.selectedToken] ?? Object.values(theme.tokens)[0];
		const presentation = this.workspace.presentation;
		const options = this.tokenOptions();
		const tokenSelectItems = options.map(item => ({ value: item.id, label: item.id }));
		const exportCss = this.compileDraftCSS(':root');

		return html`
			<section class="site-band" aria-labelledby="studio-page-heading">
				<h1 id="studio-page-heading" class="site-h1">Customize any of ${THEME_COUNT} compiled themes and export portable CSS.</h1>
				<p class="site-lede">
					Edit managed palette seeds, radii, rhythm, and component pins with live undo/redo, paired light and dark branch editing, and zero-dependency CSS or JSON export. For dual-iframe candidate verification, open the <a href=${this.href('/legacy/theme-review.html')}>Legacy Theme Review workbench</a>.
				</p>

				<div class="studio-toolbar">
					<en-select
						id="studio-preset-select"
						size="small"
						label="Starting theme"
						.items=${STARTING_PRESET_ITEMS}
						.value=${this.presetId}
						@en-change=${(e: CustomEvent<{ proposed: string }>) => {
							acceptValueChange<string>(e, id => {
								void this.loadStartingPreset(id);
								return id;
							});
						}}
					></en-select>

					<en-select
						id="studio-mode-select"
						size="small"
						label="Edit mode"
						.items=${EDIT_MODE_ITEMS}
						.value=${theme.mode}
						@en-change=${(e: CustomEvent<{ proposed: string }>) => {
							acceptValueChange<string>(e, next => {
								const mode = next as ThemeMode;
								this.mutate(() => this.workspace.setAppearance(mode), `Switched editing branch to ${mode}.`, true);
								return mode;
							});
						}}
					></en-select>

					<en-select
						id="studio-density-select"
						size="small"
						label="Density"
						.items=${DENSITY_ITEMS}
						.value=${theme.density}
						@en-change=${(e: CustomEvent<{ proposed: string }>) => {
							acceptValueChange<string>(e, next => {
								const density = next as ThemeDensity;
								this.mutate(() => this.workspace.setDensity(density), `Updated density to ${density}.`, true);
								return density;
							});
						}}
					></en-select>

					<div class="studio-toolbar-buttons">
						<button type="button" class="site-cta-secondary studio-btn" ?disabled=${!this.workspace.canUndo} @click=${() => this.mutate(() => this.workspace.undo(), 'Undid last token change.', true)}>Undo</button>
						<button type="button" class="site-cta-secondary studio-btn" ?disabled=${!this.workspace.canRedo} @click=${() => this.mutate(() => this.workspace.redo(), 'Redid token change.', true)}>Redo</button>
						<button type="button" class="site-cta-secondary studio-btn" @click=${() => this.mutate(() => this.workspace.reset(), 'Reset draft to starting preset.', true)}>Reset</button>
						<button type="button" class="site-cta-primary studio-btn" @click=${() => void this.copyText('studio-css', exportCss)}>
							${this.copiedKey === 'studio-css' ? 'Copied CSS' : 'Copy CSS'}
						</button>
						<button type="button" class="site-cta-secondary studio-btn" @click=${() => this.downloadText(`${this.presetId}.css`, exportCss, 'text/css')}>
							Download CSS
						</button>
						${this.fsAvailable ? html`
							<button type="button" class="site-cta-secondary studio-btn" ?disabled=${this.fsBusy} @click=${() => void this.openFromFileSystem()}>Open file</button>
							<button type="button" class="site-cta-secondary studio-btn" ?disabled=${this.fsBusy} @click=${() => void this.saveToFileSystem(false)}>
								${this.fileHandle ? `Save ${this.fileHandle.name}` : 'Save JSON'}
							</button>
						` : html`
							<button type="button" class="site-cta-secondary studio-btn" @click=${() => this.downloadText(`${this.presetId}-studio.json`, this.buildExportJSON(), 'application/json')}>
								Download JSON
							</button>
						`}
					</div>
				</div>

				<p class="studio-status a11y-log" role="status" aria-live="polite" style="margin-block-start:0.85rem">${this.statusMessage}</p>
				${this.editorError ? html`<en-alert variant="danger" role="alert">${this.editorError}</en-alert>` : nothing}
			</section>

			<section class="site-band" aria-label="Theme Studio workspace">
				<div class="studio-grid">
					<div class="site-card studio-editor-panel">
						<h2 class="site-h3">Managed Token Editor</h2>
						<div class="studio-shortcuts">
							${COORDINATED_SHORTCUTS.filter(s => theme.tokens[s.id]).map(s => html`
								<button
									type="button"
									class="hero-theme-pill"
									aria-pressed=${this.selectedToken === s.id ? 'true' : 'false'}
									@click=${() => {
										this.selectedToken = s.id;
										this.editorResetRevision++;
										this.requestUpdate();
									}}
								>${s.label}</button>
							`)}
						</div>

						<div class="studio-token-picker">
							<en-search-input
								id="studio-token-search"
								label="Filter tokens"
								size="small"
								placeholder="Search palette, radius, duration…"
								@en-input=${(e: CustomEvent<{ value?: string }>) => {
									this.tokenSearch = e.detail?.value ?? '';
									this.requestUpdate();
								}}
							></en-search-input>

							<en-select
								id="studio-token-select"
								size="small"
								label=${`Token (${Object.keys(theme.tokens).length} total)`}
								.items=${tokenSelectItems}
								.value=${token.id}
								@en-change=${(e: CustomEvent<{ proposed: string }>) => {
									acceptValueChange<string>(e, id => {
										this.selectedToken = id;
										this.editorResetRevision++;
										this.requestUpdate();
										return id;
									});
								}}
							></en-select>
						</div>

						<p>CSS custom property: <code>${token.cssName}</code> · Active pins: <strong>${Object.keys(theme.pins).length}</strong></p>

						${managedTokenEditorTemplate({
							token,
							descriptor: this.draft.editor(token.id),
							pin: theme.pins[token.id],
							canRestore: this.draft.canRestore(token.id),
							error: this.editorError,
							resetRevision: this.editorResetRevision,
							onApply: (value: unknown) => this.mutate(
								() => this.workspace.edit(draft => draft.setToken(token.id, value)),
								`Pinned ${token.id} (${theme.mode}). Derived tokens recomputed.`,
							),
							onRestore: () => this.mutate(
								() => this.workspace.edit(draft => draft.restoreToken(token.id)),
								`Restored ${token.id} to its baseline rule.`,
								true,
							),
							idPrefix: 'studio-token',
						})}
					</div>

					<div class="studio-preview-column">
						<div class="studio-preview-bar">
							<h2 class="site-h3">Live Preview Stage</h2>
							<en-select
								id="studio-stage-appearance"
								class="site-compact-select"
								size="small"
								label="Stage color scheme"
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
						</div>

						<div
							class="studio-live-stage"
							data-en-theme=${presentation.name}
							data-en-appearance=${this.previewAppearance}
							style=${this.previewAppearance === 'auto' ? '' : `color-scheme:${this.previewAppearance}`}
						>
							<en-card>
								<div class="themes-demo-stack">
									<div class="themes-demo-row-between">
										<strong>${presentation.name}</strong>
										<code class="comp-tag-pill">${theme.density}</code>
									</div>
									<div class="themes-demo-row">
										<en-button variant="primary">Primary</en-button>
										<en-button variant="secondary">Secondary</en-button>
										<en-button variant="ghost">Ghost</en-button>
										<en-button variant="danger">Danger</en-button>
									</div>
									<en-text-field label="Composition title" value="Untitled study"></en-text-field>
									<en-segmented-control
										label="View mode"
										size="small"
										value="preview"
										.items=${[
											{ value: 'edit', label: 'Edit' },
											{ value: 'preview', label: 'Preview' },
											{ value: 'diff', label: 'Diff' },
										]}
									></en-segmented-control>
									<div class="themes-demo-row">
										<en-checkbox label="Verified contrast" ?checked=${true}></en-checkbox>
										<en-switch label="Paired dark mode" ?checked=${true}></en-switch>
									</div>
									<en-alert variant="info">
										Diagnostics: ${theme.diagnostics.length === 0 ? '0 errors — ready for CSS export.' : `${theme.diagnostics.length} diagnostic(s).`}
									</en-alert>
								</div>
							</en-card>
						</div>

						${this.renderCodeBox('Compiled CSS preview (first 32 lines)', exportCss.split('\n').slice(0, 32).join('\n') + '\n/* … copy full CSS with "Copy CSS" above … */', 'studio-css-preview')}
					</div>
				</div>
			</section>
		`;
	}
}
