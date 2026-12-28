import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const THEME_BATCHES = [
	['default', 'vellum', 'signal', 'kinetic', 'observatory', 'sleeve'],
	['high-contrast', 'swiss-grid', 'terminal', 'spectrum-inspired', 'fluent-inspired', 'astryx-inspired'],
	['shadcn-inspired', 'radix-inspired', 'web-awesome-inspired', 'chakra-inspired', 'holotable-inspired', 'airbnb-inspired'],
] as const;

const ALL_SITE_ROUTES = [
	['/', 'en-site-home'],
	['/components/', 'en-site-components'],
	['/components/button/', 'en-site-component'],
	['/blocks/', 'en-site-blocks'],
	['/themes/', 'en-site-themes'],
	['/themes/studio/', 'en-site-theme-studio'],
	['/agents/', 'en-site-agents'],
	['/benchmarks/', 'en-site-benchmarks'],
	['/accessibility/', 'en-site-accessibility'],
	['/guides/', 'en-site-guides'],
] as const;

for (const [batchIndex, batch] of THEME_BATCHES.entries()) {
	test(`18-theme light+dark axe-core audit batch ${batchIndex + 1} (${batch.join(', ')})`, async ({ page }) => {
		test.setTimeout(90_000);
		const errors: string[] = [];
		page.on('pageerror', err => errors.push(err.message));

		await page.goto('/components/button/');
		await expect(page.locator('en-site-component')).not.toHaveAttribute('data-ssr');

		for (const themeId of batch) {
			await page.locator('#site-global-theme select').selectOption(themeId);
			if (themeId === 'default') {
				await expect(page.locator('html')).not.toHaveAttribute('data-en-theme');
			} else {
				await expect(page.locator('html')).toHaveAttribute('data-en-theme', themeId);
			}

			for (const scheme of ['light', 'dark'] as const) {
				await page.emulateMedia({ colorScheme: scheme });
				await page.locator('#site-global-appearance select').selectOption(scheme);
				await expect(page.locator('html')).toHaveAttribute('data-en-appearance', scheme);

				const report = await new AxeBuilder({ page }).analyze();
				expect(
					report.violations,
					`axe-core violations for theme="${themeId}" (${scheme}): ${JSON.stringify(report.violations, null, 2)}`,
				).toEqual([]);
			}
		}

		expect(errors).toEqual([]);
	});
}

test('multi-viewport zero horizontal overflow across all 10 routes at 320px, 375px, 768px, and 1440px', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', err => errors.push(err.message));

	for (const [route, hostTag] of ALL_SITE_ROUTES) {
		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto(route);
		await expect(page.locator(hostTag)).not.toHaveAttribute('data-ssr');

		for (const width of [320, 375, 768, 1440]) {
			await page.setViewportSize({ width, height: 800 });
			const metrics = await page.evaluate(() => {
				const topbar = document.querySelector('header.site-topbar');
				return {
					overflowPx: document.documentElement.scrollWidth - window.innerWidth,
					topbarHeight: topbar ? topbar.getBoundingClientRect().height : 0,
				};
			});
			expect(metrics.overflowPx, `${route} at ${width}px overflowed by ${metrics.overflowPx}px`).toBeLessThanOrEqual(1);
			if (width === 320) {
				expect(metrics.topbarHeight, `${route} sticky header height at 320px`).toBeLessThanOrEqual(72);
			}
		}
	}

	expect(errors).toEqual([]);
});

test('internal link & alternate Markdown crawler returns 200 OK across all top-level and sample component routes', async ({ page, request }) => {
	const checked = new Set<string>();

	for (const [route] of ALL_SITE_ROUTES) {
		await page.goto(route);
		const hrefs = await page.evaluate(() => {
			const values = new Set<string>();
			for (const el of document.querySelectorAll<HTMLAnchorElement | HTMLLinkElement>('a[href], link[rel="alternate"][href], link[rel="manifest"][href]')) {
				const raw = el.getAttribute('href');
				if (!raw || raw.startsWith('#') || raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('mailto:')) continue;
				const clean = raw.split('#')[0]!.split('?')[0]!;
				if (clean.startsWith('/')) values.add(clean);
			}
			return [...values];
		});

		for (const href of hrefs) {
			if (checked.has(href)) continue;
			checked.add(href);
			const res = await request.get(href);
			expect(res.status(), `Broken internal link "${href}" discovered on "${route}"`).toBe(200);
		}
	}

	expect(checked.size).toBeGreaterThan(25);
});

test('cold-load network budget gates heavy catalogs, theme compiler, and WebMCP chunk across routes', async ({ browser }) => {
	for (const [route, maxJsBytes] of [
		['/', 550_000],
		['/components/', 450_000],
		['/components/button/', 650_000],
		['/agents/', 480_000],
	] as const) {
		const context = await browser.newContext();
		const page = await context.newPage();
		const loadedScripts = new Map<string, number>();
		page.on('response', async res => {
			const url = res.url();
			if (res.request().resourceType() === 'script' && url.endsWith('.js') && res.status() === 200 && !loadedScripts.has(url)) {
				const body = await res.body().catch(() => Buffer.alloc(0));
				loadedScripts.set(url, body.byteLength);
			}
		});
		await page.goto(route);
		await page.waitForLoadState('networkidle');

		const urls = [...loadedScripts.keys()];
		const totalBytes = [...loadedScripts.values()].reduce((sum, bytes) => sum + bytes, 0);
		await context.close();

		expect(urls.some(u => /\/api-reference-[A-Za-z0-9_-]+\.js$/.test(u)), `${route} loaded 836 KB api-reference.js on cold start`).toBe(false);
		expect(urls.some(u => /\/showcase-catalogue-[A-Za-z0-9_-]+\.js$/.test(u)), `${route} loaded 670 KB showcase-catalogue.js on cold start`).toBe(false);
		expect(urls.some(u => /\/theme-compiler-lazy-[A-Za-z0-9_-]+\.js$/.test(u)), `${route} loaded theme-compiler-lazy.js on cold start`).toBe(false);
		expect(urls.some(u => /\/webmcp-[A-Za-z0-9_-]+\.js$/.test(u)), `${route} unexpected webmcp.js presence`).toBe(route === '/agents/');
		expect(totalBytes, `${route} cold JS bytes (${totalBytes}) exceeded ${maxJsBytes}`).toBeLessThanOrEqual(maxJsBytes);
	}
});

test('forced-colors, print media, and reduced-motion emulation preserve layout and zero errors', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', err => errors.push(err.message));

	await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
	await page.goto('/components/tabs/');
	await expect(page.locator('en-site-component')).not.toHaveAttribute('data-ssr');

	const forcedBorder = await page.locator('.pg-shell').evaluate(el => getComputedStyle(el).borderTopStyle);
	expect(forcedBorder).toBe('solid');

	await page.emulateMedia({ media: 'print' });
	const printHiddenTopbar = await page.locator('header.site-topbar').evaluate(el => getComputedStyle(el).display);
	expect(printHiddenTopbar).toBe('none');

	expect(errors).toEqual([]);
});
