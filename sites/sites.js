// Our sites as they run locally, from their site-kit worktrees. `analytics`:
// the site holds back an analytics script until the visitor accepts.
const root = new URL('../../..', import.meta.url).pathname;

export const SITES = [
	{ name: 'praktical.dev', url: 'http://127.0.0.1:4401', dir: `${root}company/praktical.dev-site-kit`, serve: 'npx vite preview --host 127.0.0.1 --port 4401 --strictPort', analytics: false, pages: ['/', '/legal'] },
	{ name: 'michalidel.com', url: 'http://127.0.0.1:4402', dir: `${root}clients/michalidel/michalidel.com-site-kit`, serve: 'npx vite preview --host 127.0.0.1 --port 4402 --strictPort', analytics: true, pages: ['/', '/privacy', '/accessibility', '/blog'] },
	{ name: 'balancedbonddogs.com', url: 'http://127.0.0.1:4403', dir: `${root}clients/shiran/shiran-site-site-kit`, serve: 'npx vite preview --host 127.0.0.1 --port 4403 --strictPort', analytics: false, pages: ['/', '/privacy', '/accessibility', '/behavior'] },
	{ name: 'kfirzvi.com', url: 'http://127.0.0.1:4404', dir: `${root}company/kfirzvi.com-site-kit`, serve: 'npx vite preview --host 127.0.0.1 --port 4404 --strictPort', analytics: false, pages: ['/', '/en/', '/privacy/', '/accessibility/'] }
].filter((site) => !process.env.SITE || process.env.SITE === site.name);
