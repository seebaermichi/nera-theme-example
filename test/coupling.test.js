import path from 'node:path'
import { couplingSuite } from '@nera-static/test-utils/theme'
import { CLASSES } from './contract.js'

// The theme styles no plugin, so its stylesheet selects its own classes only:
// every one but `page`, which it leaves to the browser's defaults.
couplingSuite({
    root: path.resolve(import.meta.dirname, '..'),
    classes: CLASSES,
    minClasses: CLASSES.length - 1,
})
