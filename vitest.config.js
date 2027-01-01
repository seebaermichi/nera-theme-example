import { neraConfig } from '@nera-static/test-utils/vitest'

export default neraConfig({
    // the fixture variants are built once, with the real CLI, before the test files
    globalSetup: ['test/global-setup.js'],
    // clean-build.test.js runs the CLI four times, which can take longer than
    // the default 5 s on a busy machine
    testTimeout: 60000,
})
