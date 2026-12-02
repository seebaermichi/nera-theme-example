import { inject } from 'vitest'
import { overrideSuite } from '@nera-static/test-utils/theme'
import { MARKER } from './variants.js'

const builds = inject('builds')

overrideSuite({
    overridden: builds.default.public,
    fallback: builds.fallback.public,
    marker: MARKER,
    after: ['site-footer__copy'],
    minPages: 5,
})
