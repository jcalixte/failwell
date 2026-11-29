import { createGlobalState, usePreferredDark, useStorage } from '@vueuse/core'
import { computed, watchEffect } from 'vue'

export type ThemeChoice = 'system' | 'light' | 'dark'

export const THEME_STORAGE_KEY = 'failwell-theme'
const THEME_ORDER: ThemeChoice[] = ['system', 'light', 'dark']
/* Must match --color-bg in src/assets/_tokens.scss. */
const THEME_COLOR = { light: '#f6f3ec', dark: '#11141c' } as const

export const useTheme = createGlobalState(() => {
  const choice = useStorage<ThemeChoice>(THEME_STORAGE_KEY, 'system')
  const prefersDark = usePreferredDark()

  const resolved = computed<'light' | 'dark'>(() =>
    choice.value === 'system'
      ? prefersDark.value
        ? 'dark'
        : 'light'
      : choice.value
  )

  watchEffect(() => {
    const root = document.documentElement
    if (choice.value === 'system') {
      root.removeAttribute('data-theme')
    } else {
      root.setAttribute('data-theme', choice.value)
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLOR[resolved.value])
  })

  const next = computed(
    () => THEME_ORDER[(THEME_ORDER.indexOf(choice.value) + 1) % THEME_ORDER.length]
  )

  const cycle = () => {
    choice.value = next.value
  }

  return { choice, resolved, next, cycle }
})
