# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-12-02

The theme now follows the anatomy every official Nera theme shares (one
stylesheet `theme.css`, `--theme-*` design tokens, the seams, the `neraTheme`
helper object), so a theme started from it starts right. A site that only
names the theme needs nothing; a site that overrides one of its files or set
one of its custom properties reads "Migration from v0.1.x".

### Added

-   Design tokens in `config/theme.yaml` under `tokens:` (`color.bg`, `color.text`, `color.muted`, `color.accent`, `color.surface`, `color.border`, `font.body`, `size.measure`, `size.space`), written by the new `partials/tokens.pug` as `--theme-<group>-<name>` custom properties in one inline `<style>`.
-   `partials/helpers.pug` with the contract functions `pageLang(page)` and `homeHref(lang)` and the internal `neraTheme` object.
-   Seams `partials/nav-main.pug` (inside `nav.site-header__nav`) and `partials/footer-extra.pug` (inside the footer, before the copyright line).
-   Layout blocks `head`, `header`, `footer` and `scripts`; a skip link to `main#main`.
-   Tests: a fixture site in English and German built with the shared theme suites of `@nera-static/test-utils` and a strict clean build; `npm run lint` runs `nera-stan`.

### Changed

-   **BREAKING**: the stylesheet is `assets/css/theme.css` (was `main.css`), linked as `/css/theme.css`.
-   **BREAKING**: every custom property is a `--theme-*` token: `--color-primary` → `--theme-color-accent`, `--color-text` → `--theme-color-text`, `--color-muted` → `--theme-color-muted`, `--color-bg` → `--theme-color-bg`, `--color-surface` → `--theme-color-surface`, `--font-sans` → `--theme-font-body`, `--measure` → `--theme-size-measure`, `--space` → `--theme-size-space`.
-   **BREAKING**: `config/theme.yaml`'s `colors.primary` is now `tokens.color.accent`, and the theme reads it.
-   **BREAKING**: page types fill the layout's `main` block (was `content`); the main element is `main#main.site-main` (was `main.content`).
-   **BREAKING**: the header no longer lists `app.navigation`; the main navigation goes into the `nav-main` seam. The brand link goes to the home page of the page's language (was `/`).
-   **BREAKING**: requires `@nera-static/core` 4.15.0 or later (`nera.generator`, was 4.6.0) and Node.js 22.12.0 or later (`engines`, was 20).
-   **BREAKING**: the footer's copyright line is `p.site-footer__copy` (was `p.site-footer__text`) and prints the build year: `© <year> <name>` (was `© <name>`).
-   **BREAKING**: the brand link and the copyright line print `app.name` as it is; the `Nera site` fallback is gone, so a site without `name` in `config/app.yaml` gets an empty brand link and `© <year> ` (as in every official Nera theme).
-   `nav.site-header__nav` (labelled "Main navigation") is always rendered, empty until the site fills the `nav-main` seam (was rendered only with `app.navigation`).
-   The `<title>` joins page and site name with ` – ` and names the site once when both are the same; `<html lang>` is the page's trimmed `lang`, else the site's, else `en`.
-   `CHANGELOG.md` is part of the package.

### Removed

-   **BREAKING**: the class `site-header__link` (the links of `app.navigation`); the links a site puts into `nav-main` carry its own classes.
-   **BREAKING**: `assets/js/main.js` and the `script` element that loaded it. The theme ships no JavaScript; a site's own script goes into the `scripts-extra` seam.
-   The `.page` rule (`margin-inline: auto` did nothing inside the main element) and the `npm run validate` script: the tests build every template and `nera-stan` parses them.

### Migration from v0.1.x

-   A site that set the old custom properties in its own CSS sets the tokens in `config/theme.yaml` instead:

    ```css
    /* before: theme/assets/css/custom.css */
    :root { --color-primary: #006400; --measure: 48rem; }
    ```

    ```yaml
    # after: config/theme.yaml
    tokens:
        color:
            accent: '#006400'
        size:
            measure: '48rem'
    ```

-   A site that styled the old classes in its own CSS renames `.site-footer__text` → `.site-footer__copy` and moves its `.site-header__link` rules to the classes of its own `nav-main` links (or `.site-header__nav a`).
-   A site without `name` in `config/app.yaml` sets it, since the brand link and the copyright line print it:

    ```yaml
    # config/app.yaml
    name: My site
    ```

-   A site that linked or overrode `/css/main.css` uses `/css/theme.css`.
-   A page type of the site that `extends ../layouts/layout.pug` renames `block content` to `block main`. An overridden `layouts/layout.pug` includes `../partials/helpers.pug` first and defines the blocks `head`, `header`, `main`, `footer` and `scripts`.
-   A site that listed links through `app.navigation` fills `theme/views/partials/nav-main.pug` with them instead:

    ```pug
    //- theme/views/partials/nav-main.pug
    a(href='/about.html')= t('About')
    ```

-   A site that relied on `/js/main.js` adds its own script through `theme/views/partials/scripts-extra.pug`.

## [0.1.5] - 2026-10-25

### Fixed

-   README: describe the theme contract as `@nera-static/core`'s instead of pointing to the generator's `ROADMAP-themes.md`, which is no longer part of the repository.

## [0.1.4] - 2026-10-13

### Fixed

-   `config/theme.yaml`'s header no longer says that theme config is "not
    wired up yet": core has exposed it as `app.theme.config` since 4.6.0. It
    now says that this example's own templates do not read it, so overriding
    `colors.primary` has no visible effect.

## [0.1.3] - 2026-10-11

### Changed

-   README shows the Test workflow and npm version badges under the title, like every other Nera package.

## [0.1.2] - 2026-10-08

Documentation only — no template, asset or config changed.

### Fixed

-   "Using it" now leads with `nera new my-site --theme example`, which leaves
    out the starter templates that would hide this theme's, and says that
    `nera validate` flags them (`theme-shadowed`) on an existing site.

## [0.1.1] - 2026-10-08

Documentation only — no template, asset or config changed.

### Fixed

-   `README.md` Requirements still said theme support was unreleased and this
    package unpublished. It now states the real floor, `@nera-static/core`
    4.6.0+, which any site on `@nera-static/nera` already has.
-   `README.md` now warns that a site scaffolded with `nera new` ships its own
    `theme/views/layouts/layout.pug` and `theme/views/pages/default.pug`,
    which override this theme's files per file, so the theme's shell stays
    hidden until those copies are removed.

## [0.1.0] - 2026-07-24

First published release. Requires a Nera generator with theme support
(`nera.generator`), available since generator 4.6.0.

### Added

-   Base shell `layouts/layout.pug` with a `content` block, and page-type
    templates `pages/default.pug` and `pages/home.pug` that extend it.
-   Partials `head`, `header`, `footer`, `scripts`, plus empty `head-extra` and
    `scripts-extra` override seams.
-   Token-driven `assets/css/main.css` and an ES-module `assets/js/main.js`
    entry following the side-effect-in-entry convention.
-   `config/theme.yaml` documenting the intended theme-defaults shape.
-   Template-compile validation (`npm run validate`) run in CI before publish.

### Changed

-   Payload moved from the inner `theme/` wrapper to the package root
    (`views/`, `assets/`, `config/`) to match the revised theme folder layout
    (generator `ROADMAP-themes.md` §1b, 2026-07-23); `files` is now
    `["views", "assets", "config"]`. Pre-release only — nothing was ever
    published under the old layout.
