<svelte:options
	customElement={{
		tag: 'praktical-consent',
		props: {
			policy: { type: 'String' },
			version: { type: 'String' },
			categories: { type: 'String' },
			lang: { type: 'String' }
		}
	}}
/>

<script lang="ts">
	// The cookie banner: Accept all, Essential only, or Customize, which opens
	// the choice per category. Nothing held back with data-consent runs before
	// the visitor agrees to its category.
	import { onMount } from 'svelte';
	import { TEXTS, RTL, pickLang, type Lang } from '../i18n/texts';
	import { activate, forget, save, stored, type Choice } from './choice';

	let { policy = '', version = '1', categories = 'analytics', lang = '' } = $props();

	const host = $host();
	let pageLang = $state<Lang>('en'); // set from `lang` or the page on mount
	let t = $derived(TEXTS[pageLang].consent);
	let rtl = $derived(RTL.includes(pageLang as Lang));
	let optional = $derived(categories.split(',').map((c) => c.trim()).filter((c) => c && c !== 'essential'));

	let choice = $state<Choice | null>(null);
	let banner = $state(false);
	let bannerHeight = $state(0);
	let picks = $state<Record<string, boolean>>({});
	let dialog: HTMLDialogElement;

	function decide(granted: Record<string, boolean>) {
		const before = choice?.granted || {};
		choice = save(version, granted);
		banner = false;
		dialog?.open && dialog.close();
		const withdrawn = Object.keys(before).filter((c) => before[c] && !granted[c]);
		withdrawn.forEach(forget);
		host.dispatchEvent(new CustomEvent('praktical-consent', { detail: choice, bubbles: true, composed: true }));
		if (withdrawn.length) location.reload(); // what already runs can't be unloaded
		else activate(granted);
	}

	// While the card shows, the page knows its height: the accessibility
	// button, in the same corner, stands above it.
	$effect(() => {
		const root = document.documentElement.style;
		if (banner && bannerHeight) root.setProperty('--pk-consent-height', `${bannerHeight + 16}px`);
		else root.removeProperty('--pk-consent-height');
	});

	const all = (value: boolean) => Object.fromEntries(optional.map((c) => [c, value]));

	export function open() {
		picks = { ...all(false), ...(choice?.granted || {}) };
		dialog.showModal();
	}

	onMount(() => {
		pageLang = pickLang(lang);
		choice = stored(version);
		if (choice) activate(choice.granted);
		else banner = true;
		(window as any).prakticalConsent = {
			get: () => choice,
			allowed: (category: string) => category === 'essential' || !!choice?.granted[category],
			open
		};
		const opener = (event: Event) => {
			const target = (event.target as Element | null)?.closest?.('[data-praktical-consent="open"]');
			if (target) {
				event.preventDefault();
				open();
			}
		};
		document.addEventListener('click', opener);
		document.querySelectorAll<HTMLElement>('[data-praktical-consent="open"][hidden]').forEach((el) => (el.hidden = false));
		const watch = new MutationObserver(() => (pageLang = pickLang(lang)));
		if (!lang) watch.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
		return () => {
			document.removeEventListener('click', opener);
			watch.disconnect();
		};
	});
</script>

<div class="root" dir={rtl ? 'rtl' : 'ltr'} lang={pageLang}>
	{#if banner}
		<section class="banner" aria-labelledby="pk-consent-title" bind:clientHeight={bannerHeight}>
			<h2 id="pk-consent-title">{t.title}</h2>
			<p>{t.text}</p>
			<div class="choices">
				<button class="solid" data-choice="all" onclick={() => decide(all(true))}>{t.acceptAll}</button>
				<button class="solid" data-choice="essential" onclick={() => decide(all(false))}>{t.essentialOnly}</button>
				<button class="plain wide" data-choice="customize" onclick={open}>{t.customize}</button>
			</div>
			{#if policy}<a class="policy" href={policy}>{t.policy}</a>{/if}
		</section>
	{/if}

	<dialog bind:this={dialog} aria-labelledby="pk-settings-title">
		<form method="dialog" class="settings">
			<header>
				<h2 id="pk-settings-title">{t.settingsTitle}</h2>
				<button class="x" value="close" aria-label={t.close}>×</button>
			</header>
			<p class="muted">{t.settingsText} {#if policy}<a href={policy}>{t.policy}</a>{/if}</p>
			<ul>
				<li>
					<div class="row">
						<span><strong>{t.categories.essential[0]}</strong><small>{t.categories.essential[1]}</small></span>
						<span class="on">{t.alwaysOn}</span>
					</div>
				</li>
				{#each optional as category (category)}
					<li>
						<label>
							<span>
								<strong>{(t.categories as any)[category]?.[0] ?? category}</strong>
								<small>{(t.categories as any)[category]?.[1] ?? ''}</small>
							</span>
							<input type="checkbox" role="switch" name={category} bind:checked={picks[category]} />
						</label>
					</li>
				{/each}
			</ul>
			<div class="actions">
				<button type="button" class="solid" data-choice="save" onclick={() => decide({ ...all(false), ...picks })}>{t.save}</button>
				<button type="button" class="plain" data-choice="all" onclick={() => decide(all(true))}>{t.acceptAll}</button>
			</div>
		</form>
	</dialog>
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
		line-height: 1.5;
	}
	h2 {
		margin: 0 0 0.35em;
		font-size: 1.05em;
	}
	p {
		margin: 0;
	}
	a {
		color: inherit;
		text-decoration: underline;
		text-underline-offset: 2px;
	}
	.banner {
		position: fixed;
		z-index: 2147483000;
		inset-inline-start: 16px;
		bottom: 16px;
		width: min(21rem, calc(100vw - 32px));
		box-sizing: border-box;
		padding: 18px 18px 14px;
		background: var(--_surface);
		border: 1px solid var(--_line);
		border-radius: var(--_radius);
		box-shadow: 0 12px 40px rgba(0, 0, 0, 0.18);
		font-size: 14px;
	}
	/* Accept all and Essential only side by side and alike; Customize under them */
	.choices {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
		margin-top: 14px;
	}
	.choices .wide {
		grid-column: 1 / -1;
	}
	.choices button {
		min-height: 38px;
		padding: 7px 10px;
	}
	.policy {
		display: block;
		margin-top: 12px;
		padding-top: 10px;
		border-top: 1px solid var(--_line);
		font-size: 0.9em;
		color: var(--_muted);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-top: 14px;
	}
	button {
		font: inherit;
		cursor: pointer;
		border-radius: calc(var(--_radius) * 0.66);
		padding: 9px 16px;
		min-height: 40px;
	}
	.solid {
		background: var(--_accent);
		color: var(--_on-accent);
		border: 1px solid var(--_accent);
		font-weight: 600;
	}
	.plain {
		background: transparent;
		color: var(--_text);
		border: 1px solid var(--_line);
	}
	button:focus-visible,
	a:focus-visible,
	input:focus-visible {
		outline: 3px solid var(--_accent);
		outline-offset: 2px;
	}
	dialog {
		width: min(34rem, calc(100vw - 32px));
		padding: 0;
		border: 1px solid var(--_line);
		border-radius: var(--_radius);
		background: var(--_surface);
		color: var(--_text);
	}
	dialog::backdrop {
		background: rgba(0, 0, 0, 0.45);
	}
	.settings {
		padding: 20px;
	}
	header {
		display: flex;
		justify-content: space-between;
		align-items: start;
		gap: 12px;
	}
	.x {
		border: 0;
		background: transparent;
		color: var(--_muted);
		font-size: 22px;
		line-height: 1;
		padding: 4px 8px;
		min-height: 0;
	}
	.muted,
	small {
		color: var(--_muted);
	}
	ul {
		list-style: none;
		margin: 14px 0 0;
		padding: 0;
	}
	li + li {
		border-top: 1px solid var(--_line);
	}
	label,
	.row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 16px;
		padding: 12px 0;
		cursor: pointer;
	}
	label span:first-child,
	.row span:first-child {
		display: grid;
		gap: 2px;
	}
	small {
		font-size: 0.87em;
	}
	.on {
		color: var(--_muted);
		font-size: 0.87em;
		white-space: nowrap;
	}
	input[type='checkbox'] {
		appearance: none;
		flex: none;
		width: 44px;
		height: 26px;
		border-radius: 13px;
		background: var(--_line);
		position: relative;
		cursor: pointer;
		transition: background 0.15s;
	}
	input[type='checkbox']::after {
		content: '';
		position: absolute;
		top: 3px;
		inset-inline-start: 3px;
		width: 20px;
		height: 20px;
		border-radius: 50%;
		background: #fff;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
		transition: inset-inline-start 0.15s;
	}
	input[type='checkbox']:checked {
		background: var(--_accent);
	}
	input[type='checkbox']:checked::after {
		inset-inline-start: 21px;
	}
	@media (prefers-reduced-motion: reduce) {
		input[type='checkbox'],
		input[type='checkbox']::after {
			transition: none;
		}
	}
</style>
