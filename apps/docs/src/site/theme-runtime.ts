import { isAppearance, type Appearance } from '../appearance.js';
import type { DocumentTheme } from '../theme-review/document-theme.js';

const THEME_KEY = 'en-reve-site-theme';
const THEME_CSS_KEY = 'en-reve-site-theme-css';
const APPEARANCE_KEY = 'en-reve-site-appearance';

export interface SiteThemeState {
	theme: string;
	appearance: Appearance;
}

export interface ScopedThemeResult {
	readonly themeName: string;
	readonly css: string;
}

export function readStoredSiteTheme(): SiteThemeState {
	if (typeof window === 'undefined') return { theme: 'default', appearance: 'auto' };
	try {
		const theme = localStorage.getItem(THEME_KEY) || 'default';
		const rawAppearance = localStorage.getItem(APPEARANCE_KEY) || 'auto';
		return { theme, appearance: isAppearance(rawAppearance) ? rawAppearance : 'auto' };
	} catch {
		return { theme: 'default', appearance: 'auto' };
	}
}

export function storeSiteTheme(state: SiteThemeState) {
	if (typeof window === 'undefined') return;
	try {
		localStorage.setItem(THEME_KEY, state.theme);
		localStorage.setItem(APPEARANCE_KEY, state.appearance);
		if (state.theme === 'default') localStorage.removeItem(THEME_CSS_KEY);
	} catch { /* Storage unavailable in restricted browser contexts. */ }
}

function storeCachedThemeCSS(id: string, name: string, css: string) {
	if (typeof window === 'undefined' || !css) return;
	try {
		localStorage.setItem(THEME_CSS_KEY, JSON.stringify({ id, name, css }));
	} catch { /* Storage quota or private mode — non-fatal. */ }
}

function clearBootThemeStyle(doc: Document | null | undefined) {
	doc?.querySelector('style[data-en-document-theme="boot"]')?.remove();
}

const scopedCache = new Map<string, ScopedThemeResult>();

/**
 * Compile scoped CSS + companion presentation rules for an isolated live preview
 * container on demand without eagerly bundling the compiler into the site shell.
 */
export async function compileScopedTheme(themeId: string, scopeSelector: string): Promise<ScopedThemeResult> {
	const cacheKey = `${themeId}::${scopeSelector}`;
	const cached = scopedCache.get(cacheKey);
	if (cached) return cached;

	const { compileScopedThemeLazy } = await import('./theme-compiler-lazy.js');
	const result = await compileScopedThemeLazy(themeId, scopeSelector);
	scopedCache.set(cacheKey, result);
	return result;
}

function applyDefaultAppearanceOnly(root: HTMLElement, appearance: Appearance) {
	const doc = root.ownerDocument;
	if (!doc?.documentElement) return;
	clearBootThemeStyle(doc);
	const html = doc.documentElement;
	html.removeAttribute('data-en-theme');
	html.setAttribute('data-en-appearance', appearance);
	html.style.colorScheme = appearance === 'auto' ? 'light dark' : appearance;
}

export class SiteThemeController {
	private root?: HTMLElement;
	private documentTheme?: DocumentTheme;
	private generation = 0;
	state: SiteThemeState = { theme: 'default', appearance: 'auto' };

	connect(root: HTMLElement, onChange: () => void) {
		this.root = root;
		this.state = readStoredSiteTheme();
		void this.apply(this.state.theme, this.state.appearance, onChange);
	}

	disconnect() {
		this.documentTheme?.disconnect();
		this.documentTheme = undefined;
		this.root = undefined;
	}

	refresh() {
		this.documentTheme?.refresh();
	}

	async apply(themeId: string, appearance: Appearance, onChange?: () => void) {
		const generation = ++this.generation;
		this.state = { theme: themeId, appearance };
		storeSiteTheme(this.state);

		if (themeId === 'default' && !this.documentTheme) {
			if (this.root) applyDefaultAppearanceOnly(this.root, appearance);
			onChange?.();
			return;
		}

		try {
			const lazy = await import('./theme-compiler-lazy.js');
			if (generation !== this.generation || !this.root) return;
			this.documentTheme ??= lazy.attachSiteDocumentTheme(this.root);

			if (themeId === 'default') {
				this.documentTheme.reset();
				applyDefaultAppearanceOnly(this.root, appearance);
				onChange?.();
				return;
			}

			const preset = await lazy.loadSitePreset(themeId);
			if (generation !== this.generation) return;
			this.documentTheme.apply(preset.workspace.presentation, { appearance, direction: 'ltr' });
			const doc = this.root.ownerDocument;
			clearBootThemeStyle(doc);
			const activeStyle = doc?.querySelector('style[data-en-document-theme]:not([data-en-document-theme="boot"])');
			const themeName = preset.workspace.presentation.name;
			if (activeStyle?.textContent) storeCachedThemeCSS(themeId, themeName, activeStyle.textContent);
			onChange?.();
		} catch {
			if (generation !== this.generation) return;
			this.state = { theme: 'default', appearance };
			this.documentTheme?.reset();
			if (this.root) applyDefaultAppearanceOnly(this.root, appearance);
			onChange?.();
		}
	}
}
