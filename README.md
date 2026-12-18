# @praktical/site-kit

Praktical's shared website components, as Web Components that work in any site (SvelteKit, plain HTML, MkDocs):

- `<praktical-consent>`: the cookie banner. **Accept all**, **Essential only**, or **Customize** per category. Scripts held back with `type="text/plain" data-consent="analytics"` run only after the visitor agrees.
- `<praktical-accessibility>`: the accessibility menu (text size, contrast, grayscale, links, readable font, animations, cursor) with the way to the accessibility statement.

Both speak English, Hebrew (right to left), Spanish and Russian, following the page's `<html lang>` unless given `lang`.

## Use

```html
<!-- in <head>: anything that needs consent, held back -->
<script type="text/plain" data-consent="analytics" src="https://…/analytics.js"></script>

<!-- before </body> -->
<praktical-consent policy="/cookies" version="2026-12-18" categories="analytics"></praktical-consent>
<praktical-accessibility statement="/accessibility"></praktical-accessibility>

<!-- in the footer: reopens the choice -->
<a href="#" data-praktical-consent="open">Cookie settings</a>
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
| `lang` | both | `en`, `he`, `es`, `ru`; default: the page's language |

Looks follow the site through CSS variables on `:root`: `--pk-accent`, `--pk-on-accent`, `--pk-surface`, `--pk-text`, `--pk-muted`, `--pk-line`, `--pk-radius`, `--pk-font`.

In the page's code: `window.prakticalConsent.allowed('analytics')`, `window.prakticalConsent.open()`, and the `praktical-consent` event on each choice.

## Work on it

```bash
npm install
npm run dev     # the demo: http://localhost:5180/demo/
npm test        # build, then the browser tests, headless
```
