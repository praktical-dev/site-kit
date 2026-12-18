import { test, expect } from '@playwright/test';

const PAGE = '/tests/page.html';
const banner = (page) => page.locator('praktical-consent section[role="region"]');
const choice = (page, name) => page.locator(`praktical-consent [data-choice="${name}"]`).first();

async function watchAnalytics(page) {
	const asked = [];
	await page.route('https://analytics.example.test/**', (route) => {
		asked.push(route.request().url());
		route.fulfill({ status: 200, contentType: 'text/javascript', body: 'window.fakeAnalytics = true;' });
	});
	return asked;
}

test('nothing runs before a choice, and the banner offers three', async ({ page }) => {
	const asked = await watchAnalytics(page);
	await page.goto(PAGE);
	await expect(banner(page)).toBeVisible();
	for (const name of ['all', 'essential', 'customize']) await expect(choice(page, name)).toBeVisible();
	await page.waitForTimeout(300);
	expect(await page.evaluate(() => window.analyticsRan)).toBeUndefined();
	expect(asked).toEqual([]);
});

test('accept all runs analytics and is remembered', async ({ page }) => {
	const asked = await watchAnalytics(page);
	await page.goto(PAGE);
	await choice(page, 'all').click();
	await expect(banner(page)).toBeHidden();
	await expect.poll(() => page.evaluate(() => window.analyticsRan)).toBe(1);
	await expect.poll(() => asked.length).toBe(1);
	await page.reload();
	await expect(banner(page)).toBeHidden();
	await expect.poll(() => page.evaluate(() => window.analyticsRan)).toBe(1);
	expect(await page.evaluate(() => window.prakticalConsent.allowed('analytics'))).toBe(true);
});

test('essential only runs nothing and is remembered', async ({ page }) => {
	const asked = await watchAnalytics(page);
	await page.goto(PAGE);
	await choice(page, 'essential').click();
	await page.reload();
	await expect(banner(page)).toBeHidden();
	await page.waitForTimeout(300);
	expect(await page.evaluate(() => window.analyticsRan)).toBeUndefined();
	expect(asked).toEqual([]);
	expect(await page.evaluate(() => window.prakticalConsent.allowed('analytics'))).toBe(false);
});

test('customize opens the choice per category; essential is always on', async ({ page }) => {
	await watchAnalytics(page);
	await page.goto(PAGE);
	await choice(page, 'customize').click();
	const dialog = page.locator('praktical-consent dialog');
	await expect(dialog).toBeVisible();
	await expect(dialog.getByText('Always on')).toBeVisible();
	const analytics = dialog.locator('input[name="analytics"]');
	await expect(analytics).not.toBeChecked();
	await analytics.check();
	await dialog.locator('[data-choice="save"]').click();
	await expect(dialog).toBeHidden();
	await expect.poll(() => page.evaluate(() => window.analyticsRan)).toBe(1);
});

test('cookie settings in the footer reopens it, and withdrawing clears what analytics left', async ({ page }) => {
	await watchAnalytics(page);
	await page.goto(PAGE);
	await choice(page, 'all').click();
	await page.evaluate(() => { document.cookie = 'ph_test_posthog=1; path=/'; localStorage.setItem('ph_test', '1'); });
	await page.getByRole('link', { name: 'Cookie settings' }).click();
	const dialog = page.locator('praktical-consent dialog');
	await expect(dialog.locator('input[name="analytics"]')).toBeChecked();
	await dialog.locator('input[name="analytics"]').uncheck();
	await Promise.all([page.waitForEvent('load'), dialog.locator('[data-choice="save"]').click()]);
	expect(await page.evaluate(() => document.cookie)).not.toContain('ph_test_posthog');
	expect(await page.evaluate(() => localStorage.getItem('ph_test'))).toBeNull();
	expect(await page.evaluate(() => window.analyticsRan)).toBeUndefined();
});

test('a new version of the notice asks again', async ({ page }) => {
	await watchAnalytics(page);
	await page.goto(PAGE);
	await choice(page, 'all').click();
	await page.evaluate(() => {
		const stored = JSON.parse(localStorage.getItem('praktical-consent'));
		localStorage.setItem('praktical-consent', JSON.stringify({ ...stored, version: 'older' }));
	});
	await page.reload();
	await expect(banner(page)).toBeVisible();
});

test('it speaks the page language, right to left in Hebrew', async ({ page }) => {
	await page.goto(PAGE);
	await page.getByRole('button', { name: 'עברית' }).click();
	await expect(choice(page, 'all')).toHaveText('אישור הכל');
	await expect(page.locator('praktical-consent .root')).toHaveAttribute('dir', 'rtl');
	await page.getByRole('button', { name: 'Español' }).click();
	await expect(choice(page, 'essential')).toHaveText('Solo esenciales');
});
