import path from 'node:path'
import { describe, expect, inject, it } from 'vitest'
import { $, page } from '@nera-static/test-utils'
import { tokensSuite } from '@nera-static/test-utils/theme'
import { INJECTED, OVERRIDE } from './variants.js'

const builds = inject('builds')

tokensSuite({
    root: path.resolve(import.meta.dirname, '..'),
    defaults: builds.default.public,
    overrides: builds.overrides.public,
    prefix: '--theme',
    override: OVERRIDE,
    injected: INJECTED,
})

describe('token rule', () => {
    // Every default of config/theme.yaml in its order, the font stack 0.1.5
    // had. Core beautifies the inline CSS, so the rule is compared with its
    // whitespace collapsed.
    it('writes the defaults as one :root rule', () => {
        const css = $(page(builds.default.public, 'index.html'))('head style').text()
        expect(css.replace(/\s+/g, ' ').trim()).toBe(':root { '
            + '--theme-color-bg: #fff; --theme-color-text: #1a1a1a; --theme-color-muted: #666; '
            + '--theme-color-accent: #0b7a4b; --theme-color-surface: #f5f5f5; --theme-color-border: #e5e5e5; '
            + '--theme-font-body: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; '
            + '--theme-size-measure: 42rem; --theme-size-space: 1rem; '
            + '}')
    })
})
