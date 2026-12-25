import { expect, test } from '@playwright/test';

function installMockFileSystemAccess() {
	const files = new Map<string, string>();
	const stats = { openCalls: 0, saveCalls: 0, writes: 0, nextAction: 'normal' as 'normal' | 'abort', nextOpenName: 'saved.json', nextSaveName: 'saved.json' };
	const makeHandle = (name: string) => ({
		name,
		async getFile() {
			return new File([files.get(name) ?? ''], name, { type: 'application/json' });
		},
		async createWritable() {
			let staged = '';
			return {
				async write(data: string) { staged += String(data); },
				async close() { files.set(name, staged); stats.writes++; },
				async abort() {},
			};
		},
	});
	(window as any).__fsMock = {
		files,
		stats,
		setFile(name: string, text: string) { files.set(name, text); },
		getFile(name: string) { return files.get(name); },
		setNextAction(action: 'normal' | 'abort') { stats.nextAction = action; },
		setNextSaveName(name: string) { stats.nextSaveName = name; },
		setNextOpenName(name: string) { stats.nextOpenName = name; },
	};
	(window as any).showSaveFilePicker = async () => {
		stats.saveCalls++;
		if (stats.nextAction === 'abort') {
			stats.nextAction = 'normal';
			throw new DOMException('User cancelled', 'AbortError');
		}
		return makeHandle(stats.nextSaveName);
	};
	(window as any).showOpenFilePicker = async () => {
		stats.openCalls++;
		if (stats.nextAction === 'abort') {
			stats.nextAction = 'normal';
			throw new DOMException('User cancelled', 'AbortError');
		}
		return [makeHandle(stats.nextOpenName)];
	};
}

test('Theme Review opens, edits, saves in-place, and supports Save as via File System Access API', async ({ page }) => {
	await page.addInitScript(installMockFileSystemAccess);
	await page.goto('/legacy/theme-review.html');
	await expect(page.getByRole('button', { name: 'Save to file', exact: true })).toBeEnabled();
	await expect(page.getByRole('button', { name: 'Open file', exact: true })).toBeEnabled();

	// First save opens the picker and binds the handle.
	await page.evaluate(() => (window as any).__fsMock.setNextSaveName('studio-candidate.json'));
	await page.getByRole('button', { name: 'Save to file', exact: true }).click();
	await expect(page.locator('.review-status')).toContainText('Saved studio-candidate.json');
	await expect(page.getByRole('button', { name: 'Save studio-candidate.json', exact: true })).toBeEnabled();
	await expect(page.getByRole('button', { name: 'Save as…', exact: true })).toBeEnabled();

	// Edit title and save again: writes in-place without reopening the picker.
	const titleField = page.getByRole('textbox', { name: 'Candidate title', exact: true });
	await titleField.fill('Updated studio candidate');
	await titleField.press('Enter');
	await page.getByRole('button', { name: 'Save studio-candidate.json', exact: true }).click();
	await expect(page.locator('.review-status')).toContainText('Saved studio-candidate.json in place.');

	const afterInPlace = await page.evaluate(() => ({
		stats: { ...(window as any).__fsMock.stats },
		raw: (window as any).__fsMock.getFile('studio-candidate.json') as string,
	}));
	expect(afterInPlace.stats.saveCalls).toBe(1);
	expect(afterInPlace.stats.writes).toBe(2);
	expect(afterInPlace.raw).toContain('Updated studio candidate');

	// Save as opens the picker again and switches to the new handle.
	await page.evaluate(() => (window as any).__fsMock.setNextSaveName('studio-v2.json'));
	await page.getByRole('button', { name: 'Save as…', exact: true }).click();
	await expect(page.getByRole('button', { name: 'Save studio-v2.json', exact: true })).toBeEnabled();

	// Cancelling the picker leaves the draft and bound handle intact.
	await page.evaluate(() => (window as any).__fsMock.setNextAction('abort'));
	await page.getByRole('button', { name: 'Open file', exact: true }).click();
	await expect(page.getByRole('button', { name: 'Save studio-v2.json', exact: true })).toBeEnabled();
	await expect(page.locator('en-alert[variant="danger"]')).toHaveCount(0);

	// Opening the first saved file via Open file restores it and rebinds the handle.
	await page.evaluate(() => (window as any).__fsMock.setNextOpenName('studio-candidate.json'));
	await page.getByRole('button', { name: 'Open file', exact: true }).click();
	await expect(page.locator('.review-status')).toContainText('Candidate reopened from studio-candidate.json');
	await expect(page.getByRole('button', { name: 'Save studio-candidate.json', exact: true })).toBeEnabled();
});

test('Showcase saves and reopens theme JSON via File System Access API and detaches handle on preset switch', async ({ page }) => {
	test.setTimeout(60_000);
	await page.addInitScript(installMockFileSystemAccess);
	await page.goto('/legacy/showcase.html');
	await expect(page.getByRole('button', { name: 'Save JSON', exact: true })).toBeEnabled();
	await expect(page.getByRole('button', { name: 'Open file', exact: true })).toBeEnabled();

	await page.getByRole('combobox', { name: 'Theme', exact: true }).selectOption('vellum');
	await expect(page.locator('.showcase-theme-status')).toContainText('Applied Vellum', { timeout: 20_000 });

	await page.evaluate(() => (window as any).__fsMock.setNextSaveName('showcase-study.json'));
	await page.getByRole('button', { name: 'Save JSON', exact: true }).click();
	await expect(page.locator('.showcase-theme-status')).toContainText('Saved showcase-study.json');
	await expect(page.getByRole('button', { name: 'Save showcase-study.json', exact: true })).toBeEnabled();

	// Second click saves in-place without reopening the picker.
	await page.getByRole('button', { name: 'Save showcase-study.json', exact: true }).click();
	await expect(page.locator('.showcase-theme-status')).toContainText('Saved showcase-study.json in place.');
	expect(await page.evaluate(() => (window as any).__fsMock.stats.saveCalls)).toBe(1);

	// Reopening via Open file applies the file and keeps the handle bound.
	await page.evaluate(() => (window as any).__fsMock.setNextOpenName('showcase-study.json'));
	await page.getByRole('button', { name: 'Open file', exact: true }).click();
	await expect(page.locator('.showcase-theme-status')).toContainText('Opened showcase-study.json');

	// Resetting to default theme detaches the file handle.
	await page.getByRole('button', { name: 'Reset theme', exact: true }).click();
	await expect(page.getByRole('button', { name: 'Save JSON', exact: true })).toBeEnabled();
});

test('File System Access buttons stay hidden when the browser lacks showOpenFilePicker/showSaveFilePicker', async ({ page }) => {
	await page.addInitScript(() => {
		delete (window as any).showOpenFilePicker;
		delete (window as any).showSaveFilePicker;
	});
	await page.goto('/legacy/theme-review.html');
	await expect(page.getByRole('button', { name: 'Export candidate', exact: true })).toBeEnabled();
	await expect(page.getByRole('button', { name: 'Save to file', exact: true })).toHaveCount(0);
	await expect(page.getByRole('button', { name: 'Open file', exact: true })).toHaveCount(0);
});
