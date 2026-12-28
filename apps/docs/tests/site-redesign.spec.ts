import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const NEW_PAGES = [
	{ path: '/', tag: 'en-site-home', heading: 'Web-standard components you can actually theme.' },
	{ path: '/benchmarks/', tag: 'en-site-benchmarks', heading: 'Nine design systems, one identical application.' },
	{ path: '/accessibility/', tag: 'en-site-accessibility', heading: 'Platform semantics first, verified in real browsers.' },
	{ path: '/guides/', tag: 'en-site-guides', heading: 'Adopt En Reve without surprises.' },
];

for (const entry of NEW_PAGES) {
	test(`${entry.path} renders SSR/DSD, hydrates cleanly without errors, and passes axe-core in light and dark mode`, async ({ page }) => {
		const errors: string[] = [];
		page.on('pageerror', err => errors.push(err.message));

		await page.goto(entry.path);
		await expect(page.locator(entry.tag)).not.toHaveAttribute('data-ssr');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.heading);
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);

		const lightAxe = await new AxeBuilder({ page }).analyze();
		expect(lightAxe.violations, JSON.stringify(lightAxe.violations, null, 2)).toEqual([]);

		// Verify dark mode contrast across canonical @en-reve/tokens bindings
		await page.locator('#site-global-appearance select').selectOption('dark');
		await expect(page.locator('html')).toHaveAttribute('data-en-appearance', 'dark');
		const darkAxe = await new AxeBuilder({ page }).analyze();
		expect(darkAxe.violations, JSON.stringify(darkAxe.violations, null, 2)).toEqual([]);

		expect(errors).toEqual([]);
	});
}

test('320px WCAG 1.4.10 reflow has zero horizontal overflow, compact single-row header, and unoccluded anchor jumps', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 568 });
	for (const entry of NEW_PAGES) {
		await page.goto(entry.path);
		await expect(page.locator(entry.tag)).not.toHaveAttribute('data-ssr');
		const metrics = await page.evaluate(() => {
			const header = document.querySelector('.site-topbar')!.getBoundingClientRect();
			return {
				overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
				headerHeight: header.height,
			};
		});
		expect(metrics.overflow, `${entry.path} overflow at 320px`).toBeLessThanOrEqual(1);
		expect(metrics.headerHeight, `${entry.path} sticky header height at 320px`).toBeLessThanOrEqual(72);
	}

	// Verify anchor navigation on /guides/ is not occluded by sticky header
	await page.goto('/guides/');
	await page.locator('.site-doc-sidebar a[href="#transactions"]').click();
	const clearance = await page.evaluate(() => {
		const headerBottom = document.querySelector('.site-topbar')!.getBoundingClientRect().bottom;
		const sectionTop = document.querySelector('#transactions')!.getBoundingClientRect().top;
		return sectionTop - headerBottom;
	});
	expect(clearance).toBeGreaterThanOrEqual(-2);
});

test('home interactive workbench morphs themes, switches benchmark metrics, exercises real 3-tier theming tabs, and navigates via en-command-palette', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', err => errors.push(err.message));

	await page.goto('/');
	await expect(page.locator('en-site-home')).not.toHaveAttribute('data-ssr');

	// Morph hero workbench theme to Observatory and Sleeve
	await page.getByRole('button', { name: 'Observatory', exact: true }).click();
	await expect(page.locator('.hero-stage')).toHaveAttribute('data-en-theme', 'observatory');
	await page.getByRole('button', { name: 'Sleeve', exact: true }).click();
	await expect(page.locator('.hero-stage')).toHaveAttribute('data-en-theme', 'sleeve');

	// Switch benchmark metric chart via dogfooded en-segmented-control
	await page.locator('[aria-labelledby="perf-heading"] en-segmented-control').getByText('JS Brotli', { exact: true }).click();
	await expect(page.locator('.bench-panel')).toContainText('93.5 KiB');

	// Switch 3-tier theming dogfooded en-tabs and verify real CSS variables & ::part(control) styles
	await page.getByRole('tab', { name: /2\. Precision/ }).click();
	await expect(page.locator('#home-tier-panel-precision .site-code-box')).toContainText('--en-button-inline-padding');

	await page.getByRole('tab', { name: /3\. Explicit/ }).click();
	const stampBorderStyle = await page.locator('#home-tier-panel-explicit en-button.home-stamp-demo').evaluate(el => {
		const btn = el.shadowRoot!.querySelector('[part~="control"]')!;
		return getComputedStyle(btn).borderTopStyle;
	});
	expect(stampBorderStyle).toBe('dashed');

	// Global theme switcher via dogfooded en-select applies Observatory to the document
	await page.locator('#site-global-theme select').selectOption('observatory');
	await expect(page.locator('html')).toHaveAttribute('data-en-theme', 'observatory');

	// Open dogfooded en-command-palette via Cmd/Ctrl+K, filter, and activate a theme command with Enter!
	await page.keyboard.press('Control+k');
	const palette = page.locator('#site-search-palette');
	await expect(palette.getByRole('dialog', { name: 'Search En Reve' })).toBeVisible();
	const searchInput = palette.getByRole('combobox');
	await searchInput.fill('Apply theme: Sleeve');
	await expect(palette.getByRole('option').first()).toContainText('Apply theme: Sleeve');
	await searchInput.press('Enter');
	await expect(page.locator('html')).toHaveAttribute('data-en-theme', 'sleeve');

	expect(errors).toEqual([]);
});

test('accessibility labs exercise FACE FormData, cancelable en-change veto, and modal dialog', async ({ page }) => {
	await page.goto('/accessibility/');
	await expect(page.locator('en-site-accessibility')).not.toHaveAttribute('data-ssr');

	// Lab 1: Submit native form and verify FACE FormData
	await page.getByRole('button', { name: 'Submit native form', exact: true }).click();
	await expect(page.locator('[aria-labelledby="lab-face-title"] .a11y-log')).toContainText('project="Editorial Layout"');

	// Lab 3: Open modal dialog and close with Escape
	await page.getByRole('button', { name: 'Open modal dialog', exact: true }).click();
	await expect(page.getByRole('dialog', { name: 'Confirm archival snapshot' })).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(page.locator('[aria-labelledby="lab-overlay-title"] .a11y-log')).toContainText('Dialog closed');

	// Lab 4: Veto spaces via cancelable en-change — accepted value rolls back while EditingController preserves live draft
	const slugField = page.locator('[aria-labelledby="lab-edit-title"] en-text-field');
	const slugInput = slugField.locator('input');
	await slugInput.fill('bad slug');
	await slugInput.press('Enter');
	await expect(page.locator('[aria-labelledby="lab-edit-title"] .a11y-log')).toContainText('Vetoed "bad slug"');
	await expect(slugField).toHaveJSProperty('value', 'en-reve-v1');
	await expect(slugInput).toHaveValue('bad slug');
});

test('legacy docs remain accessible under /legacy/ with link back to new docs', async ({ page }) => {
	await page.goto('/legacy/');
	await expect(page.locator('en-sticker-app')).not.toHaveAttribute('data-ssr');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Component sticker sheet');
	await page.getByRole('link', { name: 'New docs', exact: true }).click();
	await expect(page.locator('en-site-home')).not.toHaveAttribute('data-ssr');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Web-standard components you can actually theme.');
});

test.describe('new site without JavaScript (SSR/DSD)', () => {
	test.use({ javaScriptEnabled: false });

	test('home and benchmarks render full semantic content before hydration', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Web-standard components you can actually theme.');
		await expect(page.locator('.hero-stage')).toContainText('Canvas Inspector');
		await page.goto('/benchmarks/');
		await expect(page.locator('.site-table').first()).toContainText('404 ms');
		await expect(page.locator('.site-table').first()).toContainText('Fluent Web Components');
	});
});
