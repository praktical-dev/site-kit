# Changelog

All notable changes to `@praktical/site-kit`. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## Unreleased

## 0.2.0 - 2026-12-21

- `<praktical-credit>`: "Built by Praktical" for a site's footer, linking to praktical.dev in the page's language,
  tagged with the site it is on. A backlink unless the site sets `nofollow`.
- Licensed under MIT (was unlicensed): `LICENSE`, and `license` in `package.json`.
- Agent instructions (`CLAUDE.md`) and this changelog.
- CI: GitGrit checks every commit, and a release waits for it.
- Cross-site tests cover gitgrit.dev.

## 0.1.1-rc.0 - 2026-12-18

The first release through staged trusted publishing, on the `next` tag.

- Releases are staged on npm, and a maintainer approves each with their security key.
- Site tests serve kfirzvi.com with `vite preview`, now that it is SvelteKit.

## 0.1.0 - 2026-12-18

The first release.

- `<praktical-consent>`: the cookie banner, a small card in the corner, with Accept all, Essential only, and
  Customize per category. Held-back scripts run only after the visitor agrees.
- `<praktical-accessibility>`: the accessibility menu: text size (also `--pk-text-scale` for sites sized in px),
  contrast, grayscale, links, readable font, line spacing, reading guide, focus outline, hidden images, animations,
  cursor, and the way to the accessibility statement.
- English, Hebrew (right to left), Spanish and Russian.
- Types for the package.
- The kit's own markup passes Svelte's accessibility checks; axe-core (WCAG 2.1 A and AA) runs on each site's pages.
