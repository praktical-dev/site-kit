import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

// One file, dist/site-kit.js, that defines <praktical-consent> and
// <praktical-accessibility>. Sites bundle it (npm) or copy it (static sites).
export default defineConfig({
	plugins: [svelte({ compilerOptions: { customElement: true } })],
	root: '.',
	server: { port: 5180, open: false },
	build: {
		lib: { entry: 'src/index.ts', formats: ['es'], fileName: () => 'site-kit.js' },
		outDir: 'dist',
		emptyOutDir: true
	}
});
