# @praktical/site-kit

Praktical's shared website components, as Web Components that work in any site (SvelteKit, plain HTML, MkDocs):

- `<praktical-consent>`: the cookie banner. **Accept all**, **Essential only**, or **Customize** per category. Scripts held back with `type="text/plain" data-consent="analytics"` run only after the visitor agrees.
- `<praktical-accessibility>`: the accessibility menu (text size, contrast, grayscale, links, readable font, animations, cursor) with the way to the accessibility statement.
- `<praktical-credit>`: "Built by Praktical" for the footer: our icon and name, linking to praktical.dev in the page's language (Hebrew to `/`, the rest to `/en`), tagged `utm_source=<the site's host>&utm_medium=referral&utm_campaign=built-by`. It takes the footer's colour and font; the icon is inline, so the site asks our server for nothing.

All three speak English, Hebrew (right to left), Spanish and Russian, following the page's `<html lang>` unless given `lang`.

## Use

```html
<!-- in <head>: anything that needs consent, held back -->
<script type="text/plain" data-consent="analytics" src="https://…/analytics.js"></script>

<!-- before </body> -->
<praktical-consent policy="/cookies" version="2026-12-18" categories="analytics"></praktical-consent>
<praktical-accessibility statement="/accessibility"></praktical-accessibility>

<!-- in the footer -->
<praktical-credit></praktical-credit>

<!-- in the footer: reopens the choice; shown once the kit has loaded -->
<button type="button" data-praktical-consent="open" hidden>Cookie settings</button>
```

Load it once: `import('@praktical/site-kit')` in the browser (SvelteKit: in `onMount` of the root layout), or copy `dist/site-kit.js` and `<script type="module" src="/site-kit.js">`.

| Attribute | Of | Meaning |
|---|---|---|
| `policy` | consent | Link to the cookie notice |
| `version` | consent | Change it whenever the notice changes what is set: everyone is asked again |
| `categories` | consent | Optional categories, comma separated: `analytics`, `marketing`. Essential is always on |
| `statement` | accessibility | Link to the accessibility statement (default `/accessibility`) |
| `contrast` | accessibility | `filter` (default) or `site`: the site styles `html.pk-a11y-contrast` itself |
| `side` | accessibility | `start` (default) or `end` of the screen |
| `nofollow` | credit | Tell search engines not to count the link. Off by default: our sites and our clients' count as backlinks, with the clients' consent |
| `lang` | all | `en`, `he`, `es`, `ru`; default: the page's language |

Text size changes the root font size, and sets `--pk-text-scale` (1, 1.125, …) for sites sized in px: `calc(16px * var(--pk-text-scale, 1))`.

Looks follow the site through CSS variables on `:root`: `--pk-accent`, `--pk-on-accent`, `--pk-surface`, `--pk-text`, `--pk-muted`, `--pk-line`, `--pk-radius`, `--pk-font`.

In the page's code: `window.prakticalConsent.allowed('analytics')`, `window.prakticalConsent.open()`, and the `praktical-consent` event on each choice.

## Work on it

```bash
npm install
npm run dev     # the demo: http://localhost:5180/demo/
npm test        # build, then the browser tests, headless
npm run test:sites   # the kit inside each of our sites, and axe-core (WCAG 2.1 AA) on their pages; sites built first
```

## Release

1. Raise `version` in `package.json`, commit, and push a tag `v` + that version.
2. GitHub Actions tests it and stages it on npm: `vX.Y.Z` for `latest`, `vX.Y.Z-rc.N` for `next` (try it on a site with `npm i @praktical/site-kit@next`).
3. A maintainer approves the staged version on npmjs.com, with their security key. Only then can anyone install it.
4. Sites get `latest` through Dependabot pull requests.
