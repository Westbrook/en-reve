import { createThemePair, emitThemeCSS, emitThemePairCSS, resolveTheme } from '@en-reve/tokens';
import { resolvePreviewPair } from '../preview-theme.js';
import { attachDocumentTheme, type DocumentTheme } from '../theme-review/document-theme.js';
import { presetCompanion } from '../theme-review/companion.js';
import { loadPreset } from '../showcase/presets.js';

export const baselineSitePair = resolvePreviewPair({ name: 'en-reve-site', density: 'comfortable' });

export function attachSiteDocumentTheme(root: HTMLElement): DocumentTheme {
	return attachDocumentTheme({ root });
}

export async function loadSitePreset(themeId: string) {
	return loadPreset(themeId);
}

export async function compileScopedThemeLazy(themeId: string, scopeSelector: string): Promise<{ readonly themeName: string; readonly css: string }> {
	if (themeId === 'default') {
		const pair = createThemePair({
			name: 'en-reve-stage',
			light: resolveTheme({ mode: 'light', density: 'comfortable' }),
			dark: resolveTheme({ mode: 'dark', density: 'comfortable' }),
		});
		return {
			themeName: pair.name,
			css: emitThemePairCSS(pair, { selector: scopeSelector }),
		};
	}

	const preset = await loadPreset(themeId);
	const theme = preset.workspace.presentation;
	const css = ('light' in theme ? emitThemePairCSS(theme, { selector: scopeSelector }) : emitThemeCSS(theme, { selector: scopeSelector }))
		+ (presetCompanion(theme)?.css ?? '');
	return { themeName: theme.name, css };
}
