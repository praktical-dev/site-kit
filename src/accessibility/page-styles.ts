// What the accessibility settings do to the page itself: classes on <html>,
// styled here once for the whole document (the widget's own looks stay in its
// shadow root). A site with its own high-contrast theme sets contrast="site"
// and styles html.pk-a11y-contrast itself.
const CSS = `
html.pk-a11y-grayscale { --pk-a11y-gray: grayscale(1); }
html.pk-a11y-contrast:not(.pk-a11y-site-contrast) { --pk-a11y-contrast: contrast(1.35); }
html.pk-a11y-grayscale, html.pk-a11y-contrast:not(.pk-a11y-site-contrast) { filter: var(--pk-a11y-gray,) var(--pk-a11y-contrast,); }
html.pk-a11y-links a { text-decoration: underline !important; text-underline-offset: 3px !important; font-weight: 700 !important; outline: 1px dashed currentColor; outline-offset: 2px; }
html.pk-a11y-readable *:not(praktical-accessibility):not(praktical-consent) { font-family: Arial, Helvetica, sans-serif !important; letter-spacing: 0.04em !important; word-spacing: 0.1em !important; line-height: 1.6 !important; }
html.pk-a11y-still *, html.pk-a11y-still *::before, html.pk-a11y-still *::after { animation-duration: 0s !important; animation-delay: 0s !important; transition-duration: 0s !important; transition-delay: 0s !important; scroll-behavior: auto !important; }
html.pk-a11y-spacing *:not(praktical-accessibility):not(praktical-consent) { line-height: 1.9 !important; letter-spacing: 0.03em !important; word-spacing: 0.12em !important; }
html.pk-a11y-spacing p, html.pk-a11y-spacing li { margin-bottom: 0.8em !important; }
html.pk-a11y-focus :focus, html.pk-a11y-focus :focus-visible { outline: 3px solid #ffbf00 !important; outline-offset: 2px !important; box-shadow: 0 0 0 6px #111 !important; }
html.pk-a11y-images img, html.pk-a11y-images picture, html.pk-a11y-images video, html.pk-a11y-images iframe { visibility: hidden !important; }
html.pk-a11y-images *:not(praktical-accessibility):not(praktical-consent) { background-image: none !important; }
html.pk-a11y-cursor, html.pk-a11y-cursor * { cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 32 32'%3E%3Cpath d='M5 2l20 14H14l-3 10z' fill='black' stroke='white' stroke-width='1.5'/%3E%3C/svg%3E") 0 0, auto !important; }
`;

export function addPageStyles(): void {
	if (document.getElementById('pk-a11y-page')) return;
	const style = document.createElement('style');
	style.id = 'pk-a11y-page';
	style.textContent = CSS;
	document.head.append(style);
}
