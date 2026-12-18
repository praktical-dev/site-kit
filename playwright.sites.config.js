import { defineConfig } from '@playwright/test';
import { SITES } from './sites/sites.js';

// The kit inside each site, headless. Each site must be built first (npm run build there).
export default defineConfig({
	testDir: 'sites',
	use: { headless: true },
	workers: 4,
	webServer: SITES.map((site) => ({ command: site.serve, cwd: site.dir, url: site.url, reuseExistingServer: false }))
});
