// Each of our sites, served locally, with the kit wired in: the banner, the
// consent gate, the footer link and the accessibility menu all work there.
// Run: npm run test:sites (starts the sites; see playwright.sites.config.js).
import { test, expect } from '@playwright/test';
import { SITES } from './sites.js';

const TRACKERS = /googletagmanager\.com|google-analytics\.com|posthog\.com|\/static\/array\.js|facebook\.net|clarity\.ms/;

async function watchTrackers(page) {
	const asked = [];
	await page.route(TRACKERS, (route) => {
		asked.push(route.request().url());
		route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
	});
	return asked;
}

const banner = (page) => page.locator('praktical-consent section[role="region"]');
const choice = (page, name) => page.locator(`praktical-consent .banner [data-choice="${name}"]`);

for (const site of SITES) {
	test.describe(site.name, () => {
		test.use({ baseURL: site.url });

		test('asks first, with three choices, and loads no tracker before', async ({ page }) => {
			const asked = await watchTrackers(page);
			await page.goto('/');
			await expect(banner(page)).toBeVisible();
			for (const name of ['all', 'essential', 'customize']) await expect(choice(page, name)).toBeVisible();
			await page.waitForTimeout(500);
			expect(asked).toEqual([]);
		});

		test('the banner and the menu link to pages that exist', async ({ page, request }) => {
			await page.goto('/');
			const policy = await page.locator('praktical-consent .banner a.policy').getAttribute('href');
			expect((await request.get(policy)).status(), `cookie notice ${policy}`).toBe(200);
			await page.locator('praktical-accessibility .trigger').click();
			const statement = await page.locator('praktical-accessibility .panel a').getAttribute('href');
			expect((await request.get(statement)).status(), `accessibility statement ${statement}`).toBe(200);
		});

		test('essential only keeps trackers out, also after reload', async ({ page }) => {
			const asked = await watchTrackers(page);
			await page.goto('/');
			await choice(page, 'essential').click();
			await page.reload();
			await expect(banner(page)).toBeHidden();
			await page.waitForTimeout(500);
			expect(asked).toEqual([]);
		});

		test('accept all runs what the site held back', async ({ page }) => {
			const asked = await watchTrackers(page);
			await page.goto('/');
			await choice(page, 'all').click();
			if (site.analytics) await expect.poll(() => asked.length, { message: 'its analytics loads' }).toBeGreaterThan(0);
			else {
				await page.waitForTimeout(500);
				expect(asked, 'this site has no analytics yet').toEqual([]);
			}
		});

		test('the footer reopens the choice', async ({ page }) => {
			await page.goto('/');
			await choice(page, 'essential').click();
			const opener = page.locator('footer [data-praktical-consent="open"]').first();
			await expect(opener).toBeVisible();
			await opener.click();
			await expect(page.locator('praktical-consent dialog')).toBeVisible();
		});

		test('larger text makes the text larger', async ({ page }) => {
			await page.goto('/');
			await choice(page, 'essential').click();
			const text = page.locator('main p, body p').first();
			const before = await text.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
			await page.locator('praktical-accessibility .trigger').click();
			const larger = page.locator('praktical-accessibility .row button').nth(2);
			await larger.click();
			await larger.click();
			const after = await text.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
			expect(after).toBeGreaterThan(before);
		});
	});
}
