// The fixture variants the global setup builds, and the values the tests read
// back from them.
import { writeFiles } from '@nera-static/test-utils'
import { appendYaml } from '@nera-static/test-utils/theme'

export const OVERRIDE = { token: 'color.accent', value: '#006400' }

// A site token the theme does not define, with a value that would close the rule.
export const INJECTED = { token: 'color.injected', value: 'red}body{display:none' }

// What the fixture's footer-extra override prints.
export const MARKER = '<!-- fixture: footer-extra override-->'

export const BASE_PATH = '/sub'

export const VARIANTS = {
    default: null,
    overrides: (site) => writeFiles(site, {
        'config/theme.yaml': [
            'tokens:',
            '    color:',
            `        accent: '${OVERRIDE.value}'`,
            `        injected: '${INJECTED.value}'`,
            '',
        ].join('\n'),
    }),
    // without the fixture's footer-extra override: the theme's own empty seam
    fallback: (site) => writeFiles(site, { 'theme/views/partials/footer-extra.pug': null }),
    sub: (site) => appendYaml(site, 'app.yaml', `base_path: ${BASE_PATH}`),
}
