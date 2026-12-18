import { defineConfig } from '@playwright/test';

// Headless only. The page under test loads the built dist/site-kit.js.
export default defineConfig({
	testDir: 'tests',
	use: { baseURL: 'http://127.0.0.1:5181', headless: true },
	webServer: { command: 'npx vite --host 127.0.0.1 --port 5181 --strictPort', url: 'http://127.0.0.1:5181/tests/page.html', reuseExistingServer: false }
});
