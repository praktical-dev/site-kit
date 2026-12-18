import { test, expect } from '@playwright/test';

const PAGE = '/tests/page.html';
const html = (page) => page.locator('html');

test('the menu opens from its button and closes with Escape', async ({ page }) => {
	await page.goto(PAGE);
	const trigger = page.getByRole('button', { name: 'Open the accessibility menu' });
	await trigger.click();
	const panel = page.getByRole('dialog', { name: 'Accessibility' });
	await expect(panel).toBeVisible();
	await expect(panel.getByRole('link', { name: 'Accessibility statement' })).toHaveAttribute('href', '#accessibility');
	await page.keyboard.press('Escape');
	await expect(panel).toBeHidden();
	await expect(trigger).toBeFocused();
});

test('settings change the page and are remembered', async ({ page }) => {
	await page.goto(PAGE);
	await page.getByRole('button', { name: 'Open the accessibility menu' }).click();
	await page.getByRole('button', { name: 'Larger text' }).click();
	await page.getByRole('button', { name: 'Highlight links' }).click();
	await page.getByRole('button', { name: 'Grayscale' }).click();
	await expect(html(page)).toHaveClass(/pk-a11y-links/);
	await expect(html(page)).toHaveClass(/pk-a11y-grayscale/);
	expect(await page.evaluate(() => document.documentElement.style.fontSize)).toBe('112.5%');
	expect(await page.evaluate(() => document.documentElement.style.getPropertyValue('--pk-text-scale'))).toBe('1.125');
	expect(await page.evaluate(() => getComputedStyle(document.documentElement).filter)).toContain('grayscale');
	await page.reload();
	await expect(html(page)).toHaveClass(/pk-a11y-links/);
	expect(await page.evaluate(() => document.documentElement.style.fontSize)).toBe('112.5%');
	await page.getByRole('button', { name: 'Open the accessibility menu' }).click();
	await expect(page.getByRole('button', { name: 'Highlight links' })).toHaveAttribute('aria-pressed', 'true');
	await page.getByRole('button', { name: 'Reset all' }).click();
	await expect(html(page)).not.toHaveClass(/pk-a11y-/);
	expect(await page.evaluate(() => document.documentElement.style.fontSize)).toBe('');
});

test('it carries over settings from the older per-site widget', async ({ page }) => {
	await page.goto(PAGE);
	await page.evaluate(() => { localStorage.clear(); localStorage.setItem('a11y-prefs', JSON.stringify({ fontSize: 2, highlightLinks: true })); });
	await page.reload();
	await expect(html(page)).toHaveClass(/pk-a11y-links/);
	expect(await page.evaluate(() => document.documentElement.style.fontSize)).toBe('125%');
});

test('in Hebrew it speaks Hebrew', async ({ page }) => {
	await page.goto(PAGE);
	await page.getByRole('button', { name: 'עברית' }).click();
	await page.getByRole('button', { name: 'פתיחת תפריט הנגישות' }).click();
	await expect(page.getByRole('dialog', { name: 'נגישות' })).toBeVisible();
});

test('line spacing, focus outline and hidden images change the page; the reading guide follows the pointer', async ({ page }) => {
	await page.goto(PAGE);
	await page.getByRole('button', { name: 'Open the accessibility menu' }).click();
	for (const name of ['Line spacing', 'Focus outline', 'Hide images', 'Reading guide']) await page.getByRole('button', { name }).click();
	await expect(html(page)).toHaveClass(/pk-a11y-spacing/);
	await expect(html(page)).toHaveClass(/pk-a11y-focus/);
	await expect(html(page)).toHaveClass(/pk-a11y-images/);
	expect(await page.evaluate(() => getComputedStyle(document.querySelector('p')).lineHeight)).not.toBe('normal');
	await page.mouse.move(300, 250);
	const guide = page.locator('praktical-accessibility .guide');
	await expect(guide).toBeVisible();
	expect(await guide.evaluate((el) => el.style.top)).toBe('250px');
});
