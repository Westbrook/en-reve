import { test, expect } from '@playwright/test';

// Production delivery checks. Home Screen installation itself requires Apple hardware.
test('nested pages expose the same install identity and all icons decode', async ({ page, request }) => {
  for (const path of ['/', '/benchmarks/', '/legacy/showcase.html', '/legacy/workflows/settings', '/legacy/api-examples/card.html']) {
    await page.goto(path);
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', '/manifest.json');
    await expect(page.locator('meta[name="apple-mobile-web-app-capable"]')).toHaveAttribute('content', 'yes');
    await expect(page.locator('meta[name="viewport"]')).toHaveAttribute('content', /viewport-fit=cover/);
  }
  const response = await request.get('/manifest.json');
  expect(response.ok()).toBeTruthy();
  const manifest = await response.json();
  expect(manifest.display).toBe('standalone');
  for (const icon of [...manifest.icons, { src: 'apple-touch-icon.png', sizes: '180x180' }]) {
    const dimensions = await page.evaluate(async src => {
      const image = new Image();
      image.src = new URL(src, new URL('/manifest.json', location.href)).href;
      await image.decode();
      return `${image.naturalWidth}x${image.naturalHeight}`;
    }, icon.src);
    expect(dimensions).toBe(icon.sizes);
  }
});

for (const viewport of [{ width: 390, height: 844 }, { width: 844, height: 390 }, { width: 820, height: 1180 }]) {
  test(`safe-area content and navigation remain usable at ${viewport.width}×${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/legacy/conversation.html');
    // Deterministic geometry stress: emulation cannot create real hardware cutouts.
    await page.addStyleTag({ content: ':root { --docs-safe-top: 24px; --docs-safe-right: 32px; --docs-safe-bottom: 34px; --docs-safe-left: 32px; }' });
    const bounds = await page.evaluate(() => {
      const body = getComputedStyle(document.body);
      return { left: body.paddingLeft, right: body.paddingRight, bottom: body.paddingBottom,
        width: document.documentElement.scrollWidth, viewport: innerWidth };
    });
    expect(bounds).toMatchObject({ left: '32px', right: '32px', bottom: '34px' });
    expect(bounds.width).toBeLessThanOrEqual(bounds.viewport + 1);
    await expect(page.locator('.conversation-header')).toBeVisible();
  });
}

test('service worker caches core assets and serves visited pages while offline', async ({ context, page, browserName }) => {
  test.skip(browserName === 'webkit', 'Playwright context.setOffline with Service Workers is not consistently supported on Linux WebKit.');
  await page.goto('/legacy/showcase.html');
  await expect(page.locator('en-showcase-app')).not.toHaveAttribute('data-ssr');
  await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    if (!registration.active) throw new Error('Expected active docs service worker.');
  });
  await page.reload();
  await expect(page.locator('en-showcase-app')).not.toHaveAttribute('data-ssr');
  await context.setOffline(true);
  try {
    await page.reload();
    await expect(page.locator('.showcase-card > en-card')).toHaveCount(16);
    const manifestStatus = await page.evaluate(async () => (await fetch('/manifest.json')).status);
    expect(manifestStatus).toBe(200);
  } finally {
    await context.setOffline(false);
  }
});
