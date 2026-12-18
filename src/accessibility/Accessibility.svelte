<svelte:options
	customElement={{
		tag: 'praktical-accessibility',
		props: {
			statement: { type: 'String' },
			lang: { type: 'String' },
			contrast: { type: 'String' },
			side: { type: 'String' }
		}
	}}
/>

<script lang="ts">
	// The accessibility menu: text size and display settings, kept per visitor
	// in localStorage, plus the way to the site's accessibility statement.
	import { onMount } from 'svelte';
	import { TEXTS, RTL, pickLang, type Lang } from '../i18n/texts';
	import { addPageStyles } from './page-styles';

	let { statement = '/accessibility', lang = '', contrast = 'filter', side = 'start' } = $props();

	const KEY = 'praktical-a11y';
	const TOGGLES = [
		['contrast', 'pk-a11y-contrast'],
		['grayscale', 'pk-a11y-grayscale'],
		['links', 'pk-a11y-links'],
		['readable', 'pk-a11y-readable'],
		['animations', 'pk-a11y-still'],
		['cursor', 'pk-a11y-cursor'],
		['spacing', 'pk-a11y-spacing'],
		['guide', 'pk-a11y-guide'],
		['focus', 'pk-a11y-focus'],
		['images', 'pk-a11y-images']
	] as const;
	type Toggle = (typeof TOGGLES)[number][0];

	let pageLang = $state<Lang>('en'); // set from `lang` or the page on mount
	let t = $derived(TEXTS[pageLang].a11y);
	let rtl = $derived(RTL.includes(pageLang as Lang));
	let open = $state(false);
	let size = $state(0);
	let on = $state<Record<Toggle, boolean>>({ contrast: false, grayscale: false, links: false, readable: false, animations: false, cursor: false, spacing: false, guide: false, focus: false, images: false });
	let guideY = $state(-100);
	let trigger: HTMLButtonElement;
	let panel = $state<HTMLElement>();

	function apply() {
		const html = document.documentElement;
		html.style.fontSize = size ? `${100 + size * 12.5}%` : '';
		// for sites sized in px: font-size: calc(16px * var(--pk-text-scale, 1))
		if (size) html.style.setProperty('--pk-text-scale', String(1 + size * 0.125));
		else html.style.removeProperty('--pk-text-scale');
		for (const [name, cls] of TOGGLES) html.classList.toggle(cls, on[name]);
		html.classList.toggle('pk-a11y-site-contrast', contrast === 'site');
		try {
			localStorage.setItem(KEY, JSON.stringify({ size, ...on }));
		} catch {
			/* kept for this page only */
		}
	}

	function resize(step: number) {
		size = step === 0 ? 0 : Math.max(-2, Math.min(4, size + step));
		apply();
	}

	function flip(name: Toggle) {
		on[name] = !on[name];
		apply();
	}

	function resetAll() {
		size = 0;
		for (const [name] of TOGGLES) on[name] = false;
		apply();
	}

	function toggle(value = !open) {
		open = value;
		if (open) queueMicrotask(() => panel?.querySelector<HTMLElement>('button')?.focus());
		else trigger?.focus();
	}

	function load() {
		try {
			const saved = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem('a11y-prefs') || 'null');
			if (!saved) return;
			size = saved.size ?? saved.fontSize ?? 0;
			const old: Record<string, string> = { contrast: 'highContrast', links: 'highlightLinks', readable: 'readableFont', animations: 'stopAnimations', cursor: 'bigCursor' };
			for (const [name] of TOGGLES) on[name] = !!(saved[name] ?? saved[old[name] ?? name]);
		} catch {
			/* start fresh */
		}
	}

	onMount(() => {
		pageLang = pickLang(lang);
		addPageStyles();
		load();
		apply();
		const watch = new MutationObserver(() => (pageLang = pickLang(lang)));
		if (!lang) watch.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
		return () => watch.disconnect();
	});
</script>

<svelte:window
	onkeydown={(e) => open && e.key === 'Escape' && toggle(false)}
	onpointermove={(e) => on.guide && (guideY = e.clientY)}
/>

<div class="root" class:end={side === 'end'} dir={rtl ? 'rtl' : 'ltr'} lang={pageLang}>
	<button bind:this={trigger} class="trigger" aria-label={t.open} aria-expanded={open} aria-controls="pk-a11y-panel" onclick={() => toggle()}>
		<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
			<circle cx="12" cy="4.5" r="2.5" /><path d="M12 7v6" /><path d="M6 10l6 2 6-2" /><path d="M9 21l3-6 3 6" />
		</svg>
	</button>

	{#if on.guide}
		<!-- the reading guide: a band that follows the pointer down the page -->
		<div class="guide" aria-hidden="true" style:top="{guideY}px"></div>
	{/if}

	{#if open}
		<div bind:this={panel} id="pk-a11y-panel" class="panel" role="dialog" aria-labelledby="pk-a11y-title">
			<header>
				<h2 id="pk-a11y-title">{t.title}</h2>
				<button class="x" aria-label={t.close} onclick={() => toggle(false)}>×</button>
			</header>
			<div class="group" role="group" aria-labelledby="pk-a11y-size">
				<span id="pk-a11y-size">{t.fontSize}</span>
				<div class="row">
					<button aria-label={t.smaller} onclick={() => resize(-1)} disabled={size <= -2}>A−</button>
					<button onclick={() => resize(0)} aria-pressed={size === 0}>{t.reset}</button>
					<button aria-label={t.larger} onclick={() => resize(1)} disabled={size >= 4}>A+</button>
				</div>
			</div>
			<div class="toggles">
				{#each TOGGLES as [name] (name)}
					<button class="toggle" aria-pressed={on[name]} data-setting={name} onclick={() => flip(name)}>{t[name]}</button>
				{/each}
			</div>
			<footer>
				<button class="plain" onclick={resetAll}>{t.resetAll}</button>
				{#if statement}<a href={statement}>{t.statement}</a>{/if}
			</footer>
		</div>
	{/if}
</div>

<style>
	:host {
		--_accent: var(--pk-accent, #1f2937);
		--_on-accent: var(--pk-on-accent, #ffffff);
		--_surface: var(--pk-surface, #ffffff);
		--_text: var(--pk-text, #111827);
		--_muted: var(--pk-muted, #4b5563);
		--_line: var(--pk-line, rgba(0, 0, 0, 0.12));
		--_radius: var(--pk-radius, 12px);
		font-family: var(--pk-font, inherit);
	}
	.root {
		color: var(--_text);
		font-size: 15px;
		line-height: 1.4;
	}
	.trigger,
	.panel {
		position: fixed;
		z-index: 2147482000;
		inset-inline-start: 20px;
	}
	.end .trigger,
	.end .panel {
		inset-inline-start: auto;
		inset-inline-end: 20px;
	}
	/* above the cookie card while it shows (it shares the corner) */
	.trigger {
		bottom: calc(20px + var(--pk-consent-height, 0px));
		width: 52px;
		height: 52px;
		border-radius: 50%;
		background: var(--_accent);
		color: var(--_on-accent);
		border: 2px solid rgba(255, 255, 255, 0.6);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
		display: grid;
		place-items: center;
		cursor: pointer;
		padding: 0;
	}
	.trigger svg {
		width: 28px;
		height: 28px;
	}
	.panel {
		bottom: calc(84px + var(--pk-consent-height, 0px));
		width: min(20rem, calc(100vw - 40px));
		max-height: calc(100vh - 110px);
		overflow: auto;
		padding: 16px;
		background: var(--_surface);
		border: 1px solid var(--_line);
		border-radius: var(--_radius);
		box-shadow: 0 12px 40px rgba(0, 0, 0, 0.22);
	}
	header,
	footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}
	h2 {
		margin: 0;
		font-size: 1.1em;
	}
	button {
		font: inherit;
		color: var(--_text);
		background: transparent;
		border: 1px solid var(--_line);
		border-radius: calc(var(--_radius) * 0.66);
		padding: 8px 10px;
		min-height: 40px;
		cursor: pointer;
	}
	button:disabled {
		opacity: 0.4;
		cursor: default;
	}
	.x {
		border: 0;
		font-size: 22px;
		line-height: 1;
		padding: 4px 8px;
		min-height: 0;
		color: var(--_muted);
	}
	.group {
		margin-top: 12px;
		display: grid;
		gap: 6px;
		color: var(--_muted);
	}
	.row {
		display: grid;
		grid-template-columns: 1fr 1.4fr 1fr;
		gap: 6px;
	}
	.toggles {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 6px;
		margin-top: 12px;
	}
	.toggle {
		text-align: start;
	}
	[aria-pressed='true'] {
		background: var(--_accent);
		color: var(--_on-accent);
		border-color: var(--_accent);
	}
	.guide {
		position: fixed;
		z-index: 2147481000;
		inset-inline: 0;
		height: 10px;
		margin-top: 8px;
		background: var(--_accent);
		opacity: 0.55;
		pointer-events: none;
		box-shadow: 0 -2px 0 rgba(255, 255, 255, 0.8);
	}
	footer {
		margin-top: 14px;
		padding-top: 12px;
		border-top: 1px solid var(--_line);
	}
	a {
		color: var(--_text);
		text-decoration: underline;
		text-underline-offset: 2px;
	}
	button:focus-visible,
	a:focus-visible {
		outline: 3px solid var(--_accent);
		outline-offset: 2px;
	}
</style>
