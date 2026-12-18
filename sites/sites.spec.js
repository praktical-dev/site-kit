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

// The same address on the site's local server.
function local(site, href) {
	const url = new URL(href);
	return site.url + url.pathname + url.search;
}

const banner = (page) => page.locator('praktical-consent section.banner');
const choice = (page, name) => page.locator(`praktical-consent .banner [data-choice="${name}"]`);

for (const site of SITES) {
	test.describe(site.name, () => {
		// A site with a `host` opens as https://<host>, so its analytics runs as
		// it would in production: every request to that origin is answered by
		// the local server. Nothing else under that domain resolves (see
		// playwright.sites.config.js), so no test can reach the real site or
		// its analytics.
		test.use({ baseURL: site.host ? `https://${site.host}` : site.url });
		if (site.host) {
			test.beforeEach(async ({ context }) => {
				await context.route(`https://${site.host}/**`, async (route) => {
					route.fulfill({ response: await route.fetch({ url: local(site, route.request().url()) }) });
				});
			});
		}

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
			const policy = local(site, await page.locator('praktical-consent .banner a.policy').evaluate((a) => a.href));
			expect((await request.get(policy)).status(), `cookie notice ${policy}`).toBe(200);
			await page.locator('praktical-accessibility .trigger').click();
			const statement = local(site, await page.locator('praktical-accessibility .panel a').evaluate((a) => a.href));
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
