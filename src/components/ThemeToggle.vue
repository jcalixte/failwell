<script setup lang="ts">
import AppIcon, { type IconName } from '@/components/AppIcon.vue'
import { useTheme, type ThemeChoice } from '@/shared/useTheme'
import { computed } from 'vue'

const { choice, next, cycle } = useTheme()

const ICONS: Record<ThemeChoice, IconName> = {
  system: 'device-desktop',
  light: 'sun',
  dark: 'moon'
}

const accessibleName = computed(
  () => `Theme: ${choice.value}. Switch to ${next.value}.`
)
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    :aria-label="accessibleName"
    :title="accessibleName"
    @click="cycle"
  >
    <Transition name="theme-icon" mode="out-in">
      <AppIcon :key="choice" :name="ICONS[choice]" :size="18" />
    </Transition>
    <span class="theme-toggle__label" aria-hidden="true">{{ choice }}</span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: var(--target-min);
  min-width: var(--target-min);
  padding-inline: var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-out);
}

.theme-toggle:hover {
  color: var(--color-ink);
  background: var(--color-surface-sunken);
}

.theme-toggle__label {
  display: none;
  min-width: 6ch;
  text-align: left;
}

@media (min-width: 30rem) {
  .theme-toggle__label {
    display: inline;
  }
}

/* Icon swap confirms the click: quick fade, a hint of scale, exit shorter. */
.theme-icon-enter-active {
  transition:
    opacity var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

.theme-icon-leave-active {
  transition:
    opacity var(--duration-fast-exit) var(--ease-out),
    transform var(--duration-fast-exit) var(--ease-out);
}

.theme-icon-enter-from,
.theme-icon-leave-to {
  opacity: 0;
  transform: scale(0.96);
}

@media (prefers-reduced-motion: reduce) {
  .theme-icon-enter-from,
  .theme-icon-leave-to {
    transform: none;
  }
}
</style>
