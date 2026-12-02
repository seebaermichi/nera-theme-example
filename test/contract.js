// The theme's contract: what a site may rely on. Renaming or removing any of
// it is a breaking release. contract.test.js and coupling.test.js read it.

// The public classes the views write and the stylesheet styles.
export const CLASSES = [
    'skip-link',
    'site-header', 'site-header__inner', 'site-header__brand', 'site-header__nav',
    'site-main',
    'hero', 'hero__title', 'hero__subtitle',
    'page',
    'site-footer', 'site-footer__inner', 'site-footer__copy',
]

export const CONTRACT = {
    views: [
        'layouts/layout.pug',
        'partials/helpers.pug',
        'partials/tokens.pug',
        'partials/head.pug',
        'partials/header.pug',
        'partials/footer.pug',
        'partials/scripts.pug',
    ],
    seams: [
        'partials/head-extra.pug',
        'partials/nav-main.pug',
        'partials/footer-extra.pug',
        'partials/scripts-extra.pug',
    ],
    pageTypes: ['pages/default.pug', 'pages/home.pug'],
    blocks: ['head', 'header', 'main', 'footer', 'scripts'],
    helpers: ['pageLang', 'homeHref'],
    globals: ['neraTheme'],
    keys: ['label', 'tokens'],
    tokens: {
        color: ['bg', 'text', 'muted', 'accent', 'surface', 'border'],
        font: ['body'],
        size: ['measure', 'space'],
    },
    tKeys: ['Skip to content', 'Main navigation'],
    classes: CLASSES,
    contentOutputOnly: true,
}
