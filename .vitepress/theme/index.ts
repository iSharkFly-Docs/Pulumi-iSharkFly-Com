// https://vitepress.dev/guide/custom-theme
import {h} from 'vue'
import type {Theme} from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './style.css'
import AdSenseAside from './components/AdSenseAside.vue'
import Chooser from './components/Chooser.vue'
import Choosable from './components/Choosable.vue'
import Mermaid from './components/Mermaid.vue'

export default {
    extends: DefaultTheme,
    Layout: () => {
        return h(DefaultTheme.Layout, null, {
            // https://vitepress.dev/guide/extending-default-theme#layout-slots
            'aside-ads-before': () => h(AdSenseAside)
        })
    },
    enhanceApp({app}) {
        // Replacements for the Hugo chooser/choosable shortcodes used across the docs
        app.component('Chooser', Chooser)
        app.component('Choosable', Choosable)
        app.component('Mermaid', Mermaid)
    }
} satisfies Theme
