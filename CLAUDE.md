# @praktical/site-kit

Praktical's shared website components, published on npm as `@praktical/site-kit`: the cookie banner
(`<praktical-consent>`), the accessibility menu (`<praktical-accessibility>`) and the footer credit
(`<praktical-credit>`), as Web Components built with Svelte.
Our sites (praktical.dev, kfirzvi.com, michalidel.com, balancedbonddogs.com, gitgrit.dev) load it. Maintained only by
us: no outside contributions.

**[README.md](README.md) is the source** for attributes, theming, languages and the release steps. When behaviour
changes, change it there, not here.

## Where things live

- `src/consent/`, `src/accessibility/`, `src/credit/`: one folder per component. `src/i18n/`: their texts in en, he, es, ru.
- `src/index.ts`: registers the elements. `src/site-kit.d.ts`: the types sites import; keep it in step.
- `tests/`: the components on a test page, in a headless browser (Playwright).
- `sites/`: the kit inside each of our sites, served locally, plus axe-core (WCAG 2.1 A and AA) on their pages.
- `demo/`: what `npm run dev` serves.

## Run it

```sh
npm install
npm test             # build, then the browser tests, headless; CI runs this
npm run test:sites   # the kit in each site; build the sites first
npm run dev          # http://localhost:5180/demo/
```

Tests run headless. Never open browser windows on the developer's machine for them.

## Rules

- **Consent is strict.** Nothing optional runs before the visitor agrees: held-back scripts are
  `type="text/plain" data-consent="<category>"`. The banner offers Accept all, Essential only, and Customize.
- **Accessible.** The kit's own markup passes Svelte's accessibility checks and axe-core; keep it so.
- **Every language.** A new text goes into all four languages; Hebrew is right to left.
- **Looks come from the site**, through the `--pk-*` CSS variables. Don't hard-code a brand.
- A change to what is stored, or to the notice, needs a new `version` on the sites' banners, so visitors are asked again.

## Releases

- A tag `vX.Y.Z` (or `vX.Y.Z-rc.N` for `next`) runs `release.yml`: GitGrit checks the commit, the tests run, and the
  version is **staged** on npm through trusted publishing. No token anywhere.
- A maintainer approves each staged version on npmjs.com with a security key. Only then can anyone install it.
- Raise `version` in `package.json` first; the tag must match it. Note the release in [CHANGELOG.md](CHANGELOG.md).
- Sites take new versions through Dependabot pull requests.

## Changes

- One branch per feature (`feature/…`), squash-merged. GitGrit checks every commit in CI; a failing Required
  standard blocks the merge.
