import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function assertLightAndDarkAxe(page: import('@playwright/test').Page, label: string) {
	const light = await new AxeBuilder({ page }).analyze();
	expect(light.violations, `${label} light axe violations: ${JSON.stringify(light.violations, null, 2)}`).toEqual([]);

	await page.emulateMedia({ colorScheme: 'dark' });
	const dark = await new AxeBuilder({ page }).analyze();
	expect(dark.violations, `${label} dark axe violations: ${JSON.stringify(dark.violations, null, 2)}`).toEqual([]);
	await page.emulateMedia({ colorScheme: 'light' });
}

test('serves /llms.txt, /llms-full.txt, and populated sibling /components/<slug>.md contracts with authored child imports and rel="alternate"', async ({ request, page }) => {
	const llmsRes = await request.get('/llms.txt');
	expect(llmsRes.status()).toBe(200);
	const llmsText = await llmsRes.text();
	expect(llmsText).toContain('# En Reve');
	expect(llmsText).toContain('/components/button.md');
	expect(llmsText).toContain('/components/qr-code.md');
	expect(llmsText).toContain('/llms-full.txt');
	expect(llmsText).toContain('npx skills add Westbrook/en-reve');
	// Root build omits /performance/ (only generated under /en-reve/ gh-pages base)
	expect(llmsText).not.toContain('](/performance/)');

	const fullRes = await request.get('/llms-full.txt');
	expect(fullRes.status()).toBe(200);
	const fullText = await fullRes.text();
	expect(fullText).toContain('high-contrast');
	expect(fullText).toContain('swiss-grid');
	expect(fullText).toContain('terminal');
	expect(fullText).toContain('document.modelContext');
	expect(fullText).toContain('onen-change');

	for (const slug of ['button', 'tabs', 'qr-code', 'dialog', 'select']) {
		const mdRes = await request.get(`/components/${slug}.md`);
		expect(mdRes.status(), `/components/${slug}.md`).toBe(200);
		const md = await mdRes.text();
		expect(md).toContain(`\`en-${slug}\``);
		expect(md).toContain('## When to Use');
		expect(md).toContain('## Keyboard Interactions');
		expect(md).toContain('## Attributes');
		expect(md).toContain('## CSS Parts');
		expect(md).toContain(`@en-reve/elements/define/${slug}.js`);
	}

	// Verify authored child registration closure & non-empty curated starters in Markdown
	const tabsMd = await (await request.get('/components/tabs.md')).text();
	expect(tabsMd).toContain("@en-reve/elements/define/tab.js");
	expect(tabsMd).toContain("@en-reve/elements/define/tab-panel.js");

	const selectMd = await (await request.get('/components/select.md')).text();
	expect(selectMd).toContain("@en-reve/elements/define/select-option.js");
	expect(selectMd).toContain('<en-select-option ');

	await page.goto('/components/button/');
	await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveAttribute('href', /\/components\/button\.md$/);
});

test('/themes/ showcases all 18 themes, filters groups via en-segmented-control, previews companion ::part(surface) rules, and passes light+dark axe-core', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', err => errors.push(err.message));

	await page.goto('/themes/');
	await expect(page.locator('en-site-themes')).not.toHaveAttribute('data-ssr');
	await expect(page.locator('h1')).toContainText('Eighteen distinct visual languages');
	await expect(page.locator('.theme-gallery-card')).toHaveCount(18);

	// Verify the 3 new M3 themes exist, render live inside the scoped stage, and emit verified ::part(surface) rules
	for (const id of ['high-contrast', 'swiss-grid', 'terminal']) {
		const card = page.locator(`.theme-gallery-card[data-theme-card="${id}"]`);
		await expect(card).toBeVisible();
		await card.getByRole('button', { name: /Preview/i }).click();
		await expect(page.locator('.themes-live-stage')).toHaveAttribute('data-en-theme', id);
	}
	const companionCss = await page.locator('#en-themes-gallery-preview').textContent();
	expect(companionCss).toContain('::part(surface)');
	expect(companionCss).not.toContain('::part(dialog)');

	// Filter to Originals (8) and restore All (18) via dogfooded en-segmented-control
	await page.locator('#themes-group-filter').getByText('Originals (8)', { exact: true }).click();
	await expect(page.locator('.theme-gallery-card')).toHaveCount(8);
	await page.locator('#themes-group-filter').getByText('All (18)', { exact: true }).click();
	await expect(page.locator('.theme-gallery-card')).toHaveCount(18);

	await assertLightAndDarkAxe(page, '/themes/');
	await page.setViewportSize({ width: 320, height: 640 });
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
	expect(errors).toEqual([]);
});

test('/themes/studio/ loads preset from ?theme=, edits tokens via dogfooded en-select with undo, and passes light+dark axe-core', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', err => errors.push(err.message));

	await page.goto('/themes/studio/?theme=swiss-grid');
	await expect(page.locator('en-site-theme-studio')).not.toHaveAttribute('data-ssr');
	await expect(page.locator('h1')).toContainText('Customize any of 18 compiled themes');
	await expect(page.locator('.studio-live-stage')).toHaveAttribute('data-en-theme', 'swiss-grid');

	// Switch preset to terminal via dogfooded en-select
	await page.locator('#studio-preset-select select').selectOption('terminal');
	await expect(page.locator('.studio-live-stage')).toHaveAttribute('data-en-theme', 'terminal');

	// Switch density to spacious and undo
	await page.locator('#studio-density-select select').selectOption('spacious');
	await expect(page.locator('.studio-status')).toContainText('spacious');
	await page.getByRole('button', { name: 'Undo', exact: true }).click();
	await expect(page.locator('.studio-status')).toContainText('Undid');

	await assertLightAndDarkAxe(page, '/themes/studio/');
	await page.setViewportSize({ width: 320, height: 640 });
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
	expect(errors).toEqual([]);
});

test('/agents/ lists all 8 WebMCP tools in keyboard-roving vertical en-tabs, executes authentic export_theme_snippet, and passes light+dark axe-core', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', err => errors.push(err.message));

	await page.goto('/agents/');
	await expect(page.locator('en-site-agents')).not.toHaveAttribute('data-ssr');
	await expect(page.locator('h1')).toContainText('Built for human craft and autonomous coding agents alike');
	await expect(page.locator('.agents-tool-item')).toHaveCount(8);

	// Execute search_components live via inspector
	await page.getByRole('button', { name: /Execute search_components/i }).click();
	await expect(page.locator('.agents-output-pane pre')).toContainText('"en-dialog"');

	// Keyboard roving navigation across vertical en-tabs (ArrowDown moves from search_components to get_component_contract)
	await page.locator('#webmcp-tab-search_components').focus();
	await page.keyboard.press('ArrowDown');
	await expect(page.getByRole('button', { name: /Execute get_component_contract/i })).toBeVisible();
	await page.getByRole('button', { name: /Execute get_component_contract/i }).click();
	await expect(page.locator('.agents-output-pane pre')).toContainText('"tagName": "en-button"');
	await expect(page.locator('.agents-output-pane pre')).toContainText('"cssParts"');

	// Select export_theme_snippet and verify authentic swiss-grid preset pins (not generic default placeholder)
	await page.locator('#webmcp-tab-export_theme_snippet').click();
	await page.getByRole('button', { name: /Execute export_theme_snippet/i }).click();
	await expect(page.locator('.agents-output-pane pre')).toContainText('lightPins');
	await expect(page.locator('.agents-output-pane pre')).toContainText('"swiss-grid"');

	await assertLightAndDarkAxe(page, '/agents/');
	await page.setViewportSize({ width: 320, height: 640 });
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
	expect(errors).toEqual([]);
});

test('feature-detects document.modelContext (Chrome 152-160 spec), awaits waitForToolsUntil, and executes run_playground_code', async ({ page }) => {
	await page.addInitScript(() => {
		const registered = new Map<string, { tool: any; signal?: AbortSignal }>();
		let waitPromise: Promise<unknown> | null = null;
		(window as any).__webmcpTest = {
			registered,
			wasWaitCalled: () => waitPromise !== null,
			waitReady: () => waitPromise ?? Promise.resolve(),
		};
		Object.defineProperty(document, 'modelContext', {
			configurable: true,
			value: {
				registerTool(tool: any, options?: { signal?: AbortSignal }) {
					registered.set(tool.name, { tool, signal: options?.signal });
					options?.signal?.addEventListener('abort', () => registered.delete(tool.name));
					return Promise.resolve();
				},
				waitForToolsUntil(promise: Promise<unknown>) {
					waitPromise = Promise.resolve(promise);
					return promise;
				},
			},
		});
	});

	await page.goto('/components/button/');
	await expect(page.locator('en-site-component')).not.toHaveAttribute('data-ssr');
	await expect(page.locator('h1')).toContainText('Button');

	const summary = await page.evaluate(async () => {
		const state = (window as any).__webmcpTest;
		await state.waitReady();
		const names = [...state.registered.keys()];
		const searchRes = await state.registered.get('search_components').tool.execute({ query: 'qr-code', limit: 0 });
		const themeRes = await state.registered.get('apply_preview_theme').tool.execute({ themeId: 'terminal', appearance: 'dark' });
		const pgRes = await state.registered.get('run_playground_code').tool.execute({
			html: '<en-button variant="primary">WebMCP Executed</en-button><en-badge variant="success">OK</en-badge>',
			js: 'log("hello from webmcp");',
		});
		return { names, waitCalled: state.wasWaitCalled(), searchRes, themeRes, pgRes };
	});

	expect(summary.waitCalled).toBe(true);
	expect(summary.names).toEqual([
		'search_components',
		'get_component_contract',
		'list_themes',
		'export_theme_snippet',
		'get_performance_benchmarks',
		'get_skill_routing',
		'apply_preview_theme',
		'run_playground_code',
	]);
	// limit: 0 clamps cleanly to 1
	expect(summary.searchRes.components).toHaveLength(1);
	expect(summary.searchRes.components[0].tagName).toBe('en-qr-code');
	expect(summary.themeRes.applied).toBe(true);
	expect(summary.themeRes.theme).toBe('terminal');
	expect(summary.pgRes.ok).toBe(true);
	expect(summary.pgRes.logs).toContain('hello from webmcp');
	expect(summary.pgRes.renderedTags).toContain('en-button');
	expect(summary.pgRes.renderedTags).toContain('en-badge');
	await expect(page.locator('.pg-stage-canvas')).toContainText('WebMCP Executed');
	await expect(page.locator('html')).toHaveAttribute('data-en-theme', 'terminal');
});

test.describe('Milestone 3 routes without JavaScript (SSR/DSD)', () => {
	test.use({ javaScriptEnabled: false });

	test('/themes/, /themes/studio/, and /agents/ render full semantic content before hydration', async ({ page }) => {
		for (const [path, heading] of [
			['/themes/', 'Eighteen distinct visual languages'],
			['/themes/studio/', 'Customize any of 18 compiled themes'],
			['/agents/', 'Built for human craft and autonomous coding agents alike'],
		] as const) {
			await page.goto(path);
			await expect(page.locator('h1')).toContainText(heading);
			await expect(page.locator('header.site-topbar')).toBeVisible();
		}
	});
});
