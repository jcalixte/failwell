import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { THEME_STORAGE_KEY } from '@/shared/useTheme'
import ThemeToggle from './ThemeToggle.vue'

describe('Theme toggle', () => {
  it('cycles system → light → dark → system and applies the choice', async () => {
    const wrapper = mount(ThemeToggle)
    const root = document.documentElement
    const button = wrapper.get('button')

    expect(root.hasAttribute('data-theme')).toBe(false)
    expect(button.attributes('aria-label')).toBe(
      'Theme: system. Switch to light.'
    )

    await button.trigger('click')
    await nextTick()
    expect(root.getAttribute('data-theme')).toBe('light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')

    await button.trigger('click')
    await nextTick()
    expect(root.getAttribute('data-theme')).toBe('dark')

    await button.trigger('click')
    await nextTick()
    expect(root.hasAttribute('data-theme')).toBe(false)
    expect(button.attributes('aria-label')).toBe(
      'Theme: system. Switch to light.'
    )
  })
})
