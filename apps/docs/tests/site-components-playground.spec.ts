import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('/components/ directory renders all 95 elements, filters via en-text-field[type="search"], passes light+dark axe-core, and reflows at 320px', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', err => errors.push(err.message));

	await page.goto('/components/');
	await expect(page.locator('en-site-components')).not.toHaveAttribute('data-ssr');
	await expect(page.locator('.comp-dir-card')).toHaveCount(95);

	// Clean URLs omit the en- prefix
	await expect(page.locator('.comp-dir-card[href="/components/button/"]')).toBeVisible();
	await expect(page.locator('.comp-dir-card[href="/components/tabs/"]')).toBeVisible();
	await expect(page.locator('.comp-dir-card[href="/components/qr-code/"]')).toBeVisible();

	// Live search filtering via dogfooded en-text-field[type="search"]
	const searchInput = page.getByLabel('Filter components');
	await searchInput.fill('qr-code');
	await expect(page.locator('.comp-dir-card')).toHaveCount(1);
	await expect(page.locator('.comp-dir-card').first()).toContainText('QR Code');
	await searchInput.fill('');
	await expect(page.locator('.comp-dir-card')).toHaveCount(95);

	const lightAxe = await new AxeBuilder({ page }).analyze();
	expect(lightAxe.violations, JSON.stringify(lightAxe.violations, null, 2)).toEqual([]);

	await page.emulateMedia({ colorScheme: 'dark' });
	const darkAxe = await new AxeBuilder({ page }).analyze();
	expect(darkAxe.violations, JSON.stringify(darkAxe.violations, null, 2)).toEqual([]);

	await page.setViewportSize({ width: 320, height: 640 });
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);

	expect(errors).toEqual([]);
});

for (const sample of [
	{ slug: 'button', title: 'Button', tag: 'en-button' },
	{ slug: 'tabs', title: 'Tabs', tag: 'en-tabs' },
	{ slug: 'qr-code', title: 'QR Code', tag: 'en-qr-code' },
	{ slug: 'text-field', title: 'Text Field', tag: 'en-text-field' },
	{ slug: 'dialog', title: 'Dialog', tag: 'en-dialog' },
]) {
	test(`/components/${sample.slug}/ renders SSR, single sidebar, behavioral guide sections, CEM API, and passes light+dark axe-core`, async ({ page }) => {
		const errors: string[] = [];
		page.on('pageerror', err => errors.push(err.message));

		await page.goto(`/components/${sample.slug}/`);
		await expect(page.locator('en-site-component')).not.toHaveAttribute('data-ssr');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(sample.title);
		await expect(page.locator('.comp-tag-pill')).toHaveText(`<${sample.tag}>`);
		await expect(page.locator('.pg-stage-canvas')).toBeVisible();

		// Single sidebar filter ID (zero duplicate IDs or duplicated 98-link trees)
		await expect(page.locator('#comp-sidebar-filter')).toHaveCount(1);

		// Deep behavioral documentation sections
		await expect(page.locator('#usage-guidance')).toContainText('When to use');
		await expect(page.locator('#usage-guidance')).toContainText('When not to use');
		await expect(page.locator('#examples .comp-scenario-card')).toHaveCount(3);
		await expect(page.locator('#anatomy')).toContainText('Semantic owner');
		await expect(page.locator('#keyboard-accessibility table')).toBeVisible();
		await expect(page.locator('#api-reference')).toContainText(sample.tag);

		// Valid .html legacy link in component install strip
		await expect(page.locator('.comp-install-links a[href*="/legacy/"]')).toHaveCount(0);

		const axe = await new AxeBuilder({ page }).analyze();
		expect(axe.violations, JSON.stringify(axe.violations, null, 2)).toEqual([]);

		await page.emulateMedia({ colorScheme: 'dark' });
		const darkAxe = await new AxeBuilder({ page }).analyze();
		expect(darkAxe.violations, JSON.stringify(darkAxe.violations, null, 2)).toEqual([]);

		await page.setViewportSize({ width: 320, height: 640 });
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
		expect(errors).toEqual([]);
	});
}

test('/components/button/ cold load eliminates 930 KB CEM, 2 MB theme compiler, and 208-request registerAll() waterfalls', async ({ page }) => {
	const jsUrls: string[] = [];
	let jsBytes = 0;
	page.on('response', async response => {
		const url = response.url();
		const ct = response.headers()['content-type'] ?? '';
		if (ct.includes('javascript') || url.endsWith('.js')) {
			jsUrls.push(url);
			try {
				const body = await response.body();
				jsBytes += body.byteLength;
			} catch {
				// ignore redirected/canceled responses
			}
		}
	});

	await page.goto('/components/button/');
	await expect(page.locator('en-site-component')).not.toHaveAttribute('data-ssr');

	expect(jsUrls.length).toBeLessThan(125);
	expect(jsBytes).toBeLessThan(650 * 1024);
	expect(jsUrls.some(u => /apiReference-|showcase-catalogue-|theme-compiler-lazy-/.test(u))).toBe(false);
});

test('/components/tabs/ includes complete authored-child define/*.js imports and child-preserving React 19 onen-change code', async ({ page }) => {
	await page.goto('/components/tabs/');
	await expect(page.locator('en-site-component')).not.toHaveAttribute('data-ssr');

	// Header registration strip includes parent + authored children
	await expect(page.locator('.comp-install-strip')).toContainText("@en-reve/elements/define/tabs.js");
	await expect(page.locator('.comp-install-strip')).toContainText("@en-reve/elements/define/tab.js");
	await expect(page.locator('.comp-install-strip')).toContainText("@en-reve/elements/define/tab-panel.js");

	// Framework Code tab -> React 19 uses onen-change and preserves child elements
	await page.locator('#pg-tab-frameworks').click();
	await page.locator('#pg-panel-frameworks').getByText('React 19', { exact: true }).click();
	const codeBox = page.locator('#pg-panel-frameworks .site-code-box');
	await expect(codeBox).toContainText('onen-change=');
	await expect(codeBox).not.toContainText('onEnChange');
	await expect(codeBox).toContainText('<en-tab ');
	await expect(codeBox).toContainText('<en-tab-panel ');
});

test('component playground supports dogfooded controls, live code on-demand element loading, CSS @scope guard, scenario loader, and en-change veto', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', err => errors.push(err.message));

	await page.goto('/components/switch/');
	await expect(page.locator('en-site-component')).not.toHaveAttribute('data-ssr');

	// Scoped theme via dogfooded en-select + RTL toggle
	await page.locator('#pg-theme-select select').selectOption('sleeve');
	await expect(page.locator('#component-playground-stage')).toHaveAttribute('data-en-theme', 'sleeve');
	await page.getByRole('button', { name: 'LTR', exact: true }).click();
	await expect(page.locator('#component-playground-stage')).toHaveAttribute('dir', 'rtl');

	// Events tab + dogfooded veto en-change switch
	await page.locator('#pg-tab-events').click();
	await page.locator('#pg-veto-switch input').click();
	await page.locator('.pg-stage-canvas en-switch input').click();
	await expect(page.locator('.pg-event-list')).toContainText('en-change');
	await expect(page.locator('.pg-event-list')).toContainText('VETOED');
	await expect(page.locator('.pg-stage-canvas en-switch')).toHaveJSProperty('checked', true);

	// Framework code tabs + Copy for AI
	await page.locator('#pg-tab-frameworks').click();
	await page.locator('#pg-panel-frameworks').getByText('React 19', { exact: true }).click();
	await expect(page.locator('#pg-panel-frameworks .site-code-box')).toContainText('onen-change');
	await page.locator('#pg-panel-frameworks').getByText('Copy for AI', { exact: true }).click();
	await expect(page.locator('#pg-panel-frameworks .site-code-box')).toContainText("import '@en-reve/elements/define/switch.js';");

	// Live editable HTML/CSS/JS loads arbitrary en-badge on demand and guards unbalanced CSS
	await page.locator('#pg-tab-code').click();
	await page.locator('#pg-edit-html').fill('<en-badge id="custom-live" variant="success">Live Edited</en-badge>');
	await page.locator('#pg-edit-css').fill('} body { background: red; }');
	await page.getByRole('button', { name: /Run code/ }).click();
	await expect(page.locator('.pg-editor-error')).toContainText('Unbalanced');

	await page.locator('#pg-edit-css').fill('--en-color-action: #15803d;');
	await page.locator('#pg-edit-js').fill('log("custom script ran");');
	await page.getByRole('button', { name: /Run code/ }).click();
	await expect(page.locator('.pg-stage-canvas #custom-live')).toContainText('Live Edited');
	await expect(page.locator('.pg-editor-status')).toContainText('Applied');

	// Load behavioral scenario into playground
	await page.locator('#examples .comp-scenario-card').nth(1).getByRole('button', { name: 'Load in playground' }).click();
	await expect(page.locator('.pg-editor-status')).toContainText('Loaded example:');

	// Reset restores original starter
	await page.getByRole('button', { name: 'Reset', exact: true }).click();
	await expect(page.locator('.pg-stage-canvas en-switch')).toBeVisible();
	expect(errors).toEqual([]);
});

test('/blocks/ renders 6 interactive multi-theme blocks with complete child imports, Preview/Code toggle, and passes axe-core', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', err => errors.push(err.message));

	await page.goto('/blocks/');
	await expect(page.locator('en-site-blocks')).not.toHaveAttribute('data-ssr');
	await expect(page.locator('.block-card')).toHaveCount(6);

	// Morph all blocks to Observatory theme
	await page.getByRole('button', { name: 'Observatory', exact: true }).click();
	await expect(page.locator('.block-stage').first()).toHaveAttribute('data-en-theme', 'observatory');

	// Exercise Block 1 FACE form submission
	await page.locator('#block-settings-form').getByRole('button', { name: 'Save settings', exact: true }).click();
	await expect(page.locator('#block-settings-form')).toContainText('FormData submitted');

	// Toggle Code view on Block 1 via dogfooded en-segmented-control and verify authored child import
	await page.locator('#block-settings-form .block-card-controls en-segmented-control').getByText('Code', { exact: true }).click();
	await expect(page.locator('#block-settings-form .site-code-box')).toContainText("@en-reve/elements/define/choice-option.js");
	await expect(page.locator('#block-settings-form .site-code-box code')).toContainText('const template = `');
	await page.locator('#block-settings-form .block-card-controls en-segmented-control').getByText('Preview', { exact: true }).click();

	// Verify Block 2 snippet includes segmented-item.js and switches cleanly between Sample JS, DOM, and Imports
	await page.locator('#block-filter-toolbar .block-card-controls en-segmented-control').getByText('Code', { exact: true }).click();
	const block2Code = page.locator('#block-filter-toolbar .site-code-box code');
	await expect(block2Code).toContainText("@en-reve/elements/define/choice-option.js");
	await expect(block2Code).toContainText('const template = `');

	await page.locator('#block-filter-toolbar .site-code-box en-segmented-control').getByText('DOM', { exact: true }).click();
	await expect(block2Code).not.toContainText("import '");
	await expect(block2Code).toContainText('<en-segmented-control');

	await page.locator('#block-filter-toolbar .site-code-box en-segmented-control').getByText('Imports', { exact: true }).click();
	await expect(block2Code).toContainText("@en-reve/elements/define/choice-option.js");
	await expect(block2Code).not.toContainText('<en-segmented-control');

	await page.locator('#block-filter-toolbar .site-code-box en-segmented-control').getByText('Sample JS', { exact: true }).click();
	await expect(block2Code).toContainText('const template = `');

	const axe = await new AxeBuilder({ page }).analyze();
	expect(axe.violations, JSON.stringify(axe.violations, null, 2)).toEqual([]);
	expect(errors).toEqual([]);
});

test.describe('Milestone 2 routes without JavaScript (SSR/DSD)', () => {
	test.use({ javaScriptEnabled: false });

	test('/components/, /components/button/, and /blocks/ deliver semantic HTML before hydration', async ({ page }) => {
		await page.goto('/components/');
		await expect(page.locator('.comp-dir-card')).toHaveCount(95);
		await page.goto('/components/button/');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Button');
		await expect(page.locator('#usage-guidance')).toContainText('When to use');
		await expect(page.locator('#api-reference')).toContainText('en-button');
		await page.goto('/blocks/');
		await expect(page.locator('.block-card')).toHaveCount(6);
	});
});
