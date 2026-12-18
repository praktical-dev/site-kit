// axe-core on each site's pages as they render: WCAG 2.1 A and AA rules,
// with the cookie choice made so the banner isn't in the way. Serious and
// critical problems fail; the rest are listed.
import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { SITES } from './sites.js';

for (const site of SITES) {
	for (const path of site.pages ?? ['/']) {
		test(`${site.name}${path} has no serious accessibility problems`, async ({ page }, info) => {
			await page.emulateMedia({ reducedMotion: 'reduce' }); // no fade-in caught halfway
			await page.goto(site.url + '/');
			await page.evaluate(() => localStorage.setItem('praktical-consent', JSON.stringify({ version: 'any', granted: {}, at: 0 })));
			await page.goto(site.url + path);
			await page.evaluate(() => document.querySelector('praktical-consent')?.remove());
			await page.waitForTimeout(1500);
			const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
			const lines = violations.map((v) => `${v.impact.padEnd(8)} ${v.id} (${v.nodes.length}): ${v.help} — ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
			await info.attach('axe', { body: lines.join('\n') || 'nothing found', contentType: 'text/plain' });
			console.log(`\n${site.name}${path}\n  ${lines.join('\n  ') || 'nothing found'}`);
			expect(violations.filter((v) => ['serious', 'critical'].includes(v.impact)).map((v) => v.id)).toEqual([]);
		});
	}
}
