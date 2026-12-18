import { defineConfig } from '@playwright/test';
import { SITES } from './sites/sites.js';

// A site whose analytics insists on its production hostname (`host` in
// sites.js) opens as https://<host>, answered by the local server through a
// route (sites.spec.js). The real host and every name under it resolve
// nowhere, so no test can reach the real site or its analytics.
const hostRules = SITES.filter((site) => site.host).flatMap((site) => [`MAP ${site.host} ~NOTFOUND`, `MAP *.${site.host} ~NOTFOUND`]);

export default defineConfig({
	testDir: 'sites',
	use: { headless: true, launchOptions: { args: hostRules.length ? [`--host-resolver-rules=${hostRules.join(', ')}`] : [] } },
	workers: 4,
	webServer: SITES.map((site) => ({ command: site.serve, cwd: site.dir, url: site.url, reuseExistingServer: true }))
});
