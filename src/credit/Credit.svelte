<svelte:options
	customElement={{
		tag: 'praktical-credit',
		props: {
			lang: { type: 'String' },
			nofollow: { type: 'Boolean' }
		}
	}}
/>

<script lang="ts">
	// "Built by Praktical", for a site's footer: our icon and name, linking to
	// praktical.dev in the page's language. It takes the footer's colour and font,
	// and tags the link so praktical.dev's analytics can tell which site sent the
	// visitor. The icon is inline: the site asks our server for nothing.
	// The link counts for search engines unless the site sets `nofollow`.
	import { onMount } from 'svelte';
	import { TEXTS, RTL, pickLang, type Lang } from '../i18n/texts';
	import { ICON } from './icon';

	let { lang = '', nofollow = false } = $props();

	let pageLang = $state<Lang>('en'); // set from `lang` or the page on mount
	let source = $state('');
	let t = $derived(TEXTS[pageLang].credit);
	let rtl = $derived(RTL.includes(pageLang as Lang));
	let href = $derived(creditLink(pageLang, source));

	function creditLink(language: Lang, site: string) {
		const url = new URL(language === 'he' ? 'https://praktical.dev/' : 'https://praktical.dev/en');
		if (site) url.search = new URLSearchParams({ utm_source: site, utm_medium: 'referral', utm_campaign: 'built-by' }).toString();
		return url.toString();
	}

	onMount(() => {
		pageLang = pickLang(lang);
		source = location.hostname.replace(/^www\./, '');
		const watch = new MutationObserver(() => (pageLang = pickLang(lang)));
		if (!lang) watch.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
		return () => watch.disconnect();
	});
</script>

<!-- rel without noreferrer: praktical.dev should see which site the visitor came from -->
<a {href} target="_blank" rel={nofollow ? 'noopener nofollow' : 'noopener'} dir={rtl ? 'rtl' : 'ltr'} lang={pageLang}>
	<span>{t.builtBy}</span>
	<img src={ICON} alt="" width="18" height="18" />
	<strong>Praktical</strong>
	<span class="hidden">{t.newTab}</span>
</a>

<style>
	:host {
		display: inline-block;
		font-family: var(--pk-font, inherit);
	}
	a {
		display: inline-flex;
		align-items: center;
		gap: 0.4em;
		color: inherit;
		font: inherit;
		text-decoration: none;
		white-space: nowrap;
	}
	img {
		width: 1.25em;
		height: 1.25em;
		border-radius: 0.25em;
		flex: none;
	}
	strong {
		font-weight: 600;
		text-decoration: underline;
		text-decoration-color: transparent;
		text-underline-offset: 3px;
		transition: text-decoration-color 0.15s;
	}
	a:hover strong {
		text-decoration-color: currentColor;
	}
	a:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 3px;
		border-radius: 2px;
	}
	.hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	@media (prefers-reduced-motion: reduce) {
		strong {
			transition: none;
		}
	}
</style>
