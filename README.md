# @nera-static/theme-example

[![Test](https://github.com/seebaermichi/nera-theme-example/actions/workflows/test.yml/badge.svg)](https://github.com/seebaermichi/nera-theme-example/actions/workflows/test.yml)
[![npm version](https://img.shields.io/npm/v/@nera-static/theme-example)](https://www.npmjs.com/package/@nera-static/theme-example)

The minimal reference implementation of an **installable, updatable theme** for the [Nera](https://github.com/seebaermichi/nera) static site generator. It shows the anatomy every official Nera theme follows (one stylesheet, design tokens, seams, the `neraTheme` helper object, a fixture site tested with the shared theme suites) and is intentionally plain rather than pretty. Start your own theme from it, see [Development](#development).

📖 **Documentation:** [nera.js.org](https://nera.js.org) · **Style guide:** [themes and starters](https://nera.js.org/docs/style-guide/themes-and-starters.html)

A theme is an npm package that provides the base `views/`, `assets/` and `config/theme.yaml` of a site. The site's own `theme/views/` and `theme/assets/` override the theme **per file**; everything the site does not override keeps updating with `npm update`.

## Installation

```bash
npm install @nera-static/theme-example
```

```yaml
# config/app.yaml
theme: example        # → @nera-static/theme-example
```

Starting a new site? `nera new` does both in one step and leaves out its own starter templates:

```bash
npx @nera-static/nera new my-site --theme example
```

An **existing** site scaffolded with plain `nera new` has its own `theme/views/layouts/layout.pug` and `theme/views/pages/default.pug`. They override this theme's files of the same path, so delete them (or keep only the ones you mean to override). `nera validate` flags them as `theme-shadowed`.

## Page types

A page picks its page type with `layout:` in its frontmatter, a path relative to the views root:

```markdown
---
layout: pages/home.pug
title: Welcome
subtitle: A Nera site
---
Body content here.
```

| `layout:` | renders |
|---|---|
| `pages/default.pug` | the page's content in an `<article class="page">` |
| `pages/home.pug` | a hero from `title` and the optional `subtitle`, then the content |

Both extend `layouts/layout.pug` and fill its `main` block. Every page may set `title`, `description` and `lang`.

## Seams: where plugin output goes

A seam is a partial the theme ships empty. A site fills it by putting a file of the same path into its own `theme/views/`. The theme reads no plugin data: plugin output reaches a page only through a seam the site fills.

| seam | renders | typical override |
|---|---|---|
| `partials/head-extra.pug` | at the end of `<head>` | `link(rel='stylesheet' href='/css/custom.css')`, canonical links |
| `partials/nav-main.pug` | inside `nav.site-header__nav` | `include /vendor/plugin-navigation/partials/link-list-navigation` and `+linkListNav` |
| `partials/footer-extra.pug` | inside `footer.site-footer`, before the copyright line | the imprint and privacy links |
| `partials/scripts-extra.pug` | at the end of `<body>` | your own `script(type='module' src='/js/site.js')` |

In scope in every seam: `app`, `meta`, `t()` and the contract functions below.

```pug
//- theme/views/partials/footer-extra.pug
a(href='/imprint.html')= t('Imprint')
= ' · '
a(href='/privacy.html')= t('Privacy')
```

## Configuration: `config/theme.yaml`

The theme's colours, font and sizes are design tokens. Set any of them in your site's `config/theme.yaml`; the others keep their defaults:

```yaml
tokens:
    color:
        accent: '#006400'
    size:
        measure: '48rem'
```

Each token becomes a custom property `--theme-<group>-<name>` in one inline `<style>` (`_` written as `-`). A value with `<`, `>`, `{`, `}` or `;` is dropped.

| token | custom property | default |
|---|---|---|
| `color.bg` | `--theme-color-bg` | `#fff` |
| `color.text` | `--theme-color-text` | `#1a1a1a` |
| `color.muted` | `--theme-color-muted` | `#666` |
| `color.accent` | `--theme-color-accent` | `#0b7a4b` |
| `color.surface` | `--theme-color-surface` | `#f5f5f5` |
| `color.border` | `--theme-color-border` | `#e5e5e5` |
| `font.body` | `--theme-font-body` | `system-ui, -apple-system, Segoe UI, Roboto, sans-serif` |
| `size.measure` | `--theme-size-measure` | `42rem` |
| `size.space` | `--theme-size-space` | `1rem` |

`label: Example` names the theme for a themes UI.

## Translations

Every string the theme renders goes through `t()` with an English key, so an English site needs nothing. For other languages add the keys under `translations.<lang>` in `config/app.yaml`:

```yaml
translations:
    de:
        Skip to content: Zum Inhalt springen
        Main navigation: Hauptnavigation
```

| key | where |
|---|---|
| `Skip to content` | the skip link |
| `Main navigation` | `aria-label` of the header navigation |

## Overriding the theme

| to change | do this | keeps theme updates for |
|---|---|---|
| a colour, the font, a size | the token in your `config/theme.yaml` | everything |
| a few CSS rules | `theme/assets/css/custom.css`, linked from your `head-extra.pug` | everything |
| where plugin output goes | override a seam | every other file |
| one partial or page type | copy it to `theme/views/<same path>` | every other file |
| the whole shell | override `layouts/layout.pug` | page types, partials, CSS |
| a new page type | `theme/views/pages/<name>.pug` with `extends ../layouts/layout.pug` | everything |

Never override `assets/css/theme.css` unless you accept losing its updates.

The layout defines these blocks:

| block | where | default |
|---|---|---|
| `head` | end of `<head>`, after `head-extra.pug` | empty |
| `header` | start of `<body>`, after the skip link | the site header |
| `main` | inside `main#main.site-main` | the page's content |
| `footer` | after `</main>` | the site footer |
| `scripts` | end of `<body>` | `scripts-extra.pug` |

Your own views and layout may call the contract functions of `partials/helpers.pug`:

| function | returns |
|---|---|
| `pageLang(page)` | the language of a page (`{ meta }`): its `lang`, else the site's, else `en` |
| `homeHref(lang)` | the href of that language's home page (its `index.html` with the shortest path), else `/` |

`neraTheme`, the object that holds the theme's internal helpers, is not part of the contract. A layout of your own includes `../partials/helpers.pug` first, as the theme's does.

## What your site must do

-   Name the theme in `config/app.yaml` (`theme: example`) and set `name` and `lang` there.
-   Give every page a `layout:` of one of the page types, and a `title`.
-   Fill `footer-extra.pug` with your legal links if your site needs an imprint or a privacy page.

## Accessibility and privacy

Every page has a skip link to `main#main`, `<html lang>` from the page's language and a labelled header navigation. The theme loads nothing from another host, ships no JavaScript and sets no cookie. Its fixture site passes `nera validate` and `nera build --check` with every rule at `error`.

## Versioning

The theme follows semantic versioning over its contract: view, partial, seam and block paths; the contract functions; token names and every `config/theme.yaml` key; the `t()` keys; the public classes. While it is `0.x`, a breaking change raises the minor version.

| change | release |
|---|---|
| remove or rename any of these, change what a key means, raise the `nera.generator` floor | major (minor under `0.x`) |
| add a view, seam, block, token, key, class or `t()` key; change a token's default | minor (patch under `0.x`) |
| a CSS or markup fix that keeps the contract, docs | patch |

Requires `@nera-static/core` 4.15.0 or later (`nera.generator` in `package.json`), which any site on a current `@nera-static/nera` has, and Node.js 22.12.0 or later.

## Development

```bash
npm ci
npm run lint       # nera-stan: code, CSS, Pug and structure
npx vitest run     # builds the fixture site test/site/ in temporary copies and checks it
```

The tests are the shared theme suites of [`@nera-static/test-utils`](https://www.npmjs.com/package/@nera-static/test-utils) (contract, coupling, tokens, override, subdirectory) and a strict clean build, against the fixture variants in `test/variants.js`. To look at the fixture site: `cd test/site && npx nera build && npx nera serve`.

### Using it as a blueprint

Start a new theme with the repo template in the generator repo, `node scripts/new-repo.js theme nera-theme-<name>`, or copy this one:

```bash
npx degit github:seebaermichi/nera-theme-example my-theme
cd my-theme && git init
```

1.  Rename the package in `package.json` (`@yourscope/theme-<name>`), reset `version` to `0.1.0`, and update `description`, `repository`, `bugs` and `homepage`.
2.  Keep the plumbing that lets core find the theme: `type`, `files`, the `exports` entry for `./package.json`, and `nera.generator`.
3.  Change the look in `assets/css/theme.css` and the tokens in `config/theme.yaml`; keep every custom property under `--theme-*` (public tokens) or `--<name>-*` (your internal aliases).
4.  Change the markup in `views/`, keep the seams, and keep the helper object's name `neraTheme`, so the shared partials read the same in every theme.
5.  Grow the fixture site in `test/site/` with every page type and plugin the theme styles, and extend the lists in `test/contract.js`.

## License

MIT, see [LICENSE](LICENSE).
