import { test, expect } from '@playwright/test';

const PAGE = '/tests/page.html';

test('the credit links to praktical.dev in English, tagged with the site it is on', async ({ page }) => {
	await page.goto(PAGE);
	const link = page.getByRole('link', { name: 'Built by Praktical (opens in a new tab)' });
	await expect(link).toBeVisible();
	const href = new URL(await link.getAttribute('href'));
	expect(href.origin + href.pathname).toBe('https://praktical.dev/en');
	expect(Object.fromEntries(href.searchParams)).toEqual({ utm_source: '127.0.0.1', utm_medium: 'referral', utm_campaign: 'built-by' });
	await expect(link).toHaveAttribute('target', '_blank');
	// the referrer must reach praktical.dev
	expect(await link.getAttribute('rel')).not.toContain('noreferrer');
	// a backlink by default
	expect(await link.getAttribute('rel')).not.toContain('nofollow');
});

test('with nofollow, search engines are told not to count the link', async ({ page }) => {
	await page.goto(PAGE);
	await page.locator('praktical-credit').evaluate((el) => el.setAttribute('nofollow', ''));
	await expect(page.getByRole('link', { name: /Built by Praktical/ })).toHaveAttribute('rel', 'noopener nofollow');
});

test('in Hebrew it speaks Hebrew and links to the Hebrew site', async ({ page }) => {
	await page.goto(PAGE);
	await page.getByRole('button', { name: 'עברית' }).click();
	const link = page.getByRole('link', { name: /נבנה על ידי/ });
	await expect(link).toBeVisible();
	expect(new URL(await link.getAttribute('href')).pathname).toBe('/');
});

test('the icon is inline: the credit asks no server for anything', async ({ page }) => {
	const asked = [];
	page.on('request', (r) => !r.url().startsWith('http://127.0.0.1') && !r.url().startsWith('data:') && asked.push(r.url()));
	await page.goto(PAGE);
	await expect(page.locator('praktical-credit img')).toHaveAttribute('src', /^data:image\/png;base64,/);
	expect(asked).toEqual([]);
});
