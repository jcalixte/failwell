<script setup lang="ts">
import ThemeToggle from '@/components/ThemeToggle.vue'
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="app">
    <header class="app-header">
      <nav class="app-nav" aria-label="Main">
        <router-link class="brand" :to="{ name: 'home' }">
          <img class="brand__logo" src="/loop.png" alt="" width="28" height="28" />
          <span class="brand__name">fail well</span>
        </router-link>
        <div class="app-nav__end">
          <router-link class="app-nav__link" :to="{ name: 'about' }">about</router-link>
          <ThemeToggle />
        </div>
      </nav>
    </header>

    <main id="main" class="app-main" tabindex="-1">
      <RouterView />
    </main>

    <footer class="app-footer">
      <span>Local only. Your data stays on this device.</span>
      <a
        href="https://github.com/jcalixte/failwell/issues"
        target="_blank"
        rel="noopener noreferrer"
        >report an issue</a
      >
    </footer>
  </div>
</template>

<style scoped>
.skip-link {
  position: absolute;
  left: var(--space-2);
  top: var(--space-2);
  z-index: 10;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-family: var(--font-mono);
  transform: translateY(-200%);
}

.skip-link:focus-visible {
  transform: none;
}

.app {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100dvh;
}

.app-header {
  border-bottom: 1px solid var(--color-rule);
}

.app-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  width: min(100% - 2 * var(--gutter), var(--measure-page));
  margin-inline: auto;
  min-height: 3.5rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--target-min);
  color: var(--color-ink);
  text-decoration: none;
}

.brand__logo {
  width: 28px;
  height: 28px;
}

.brand__name {
  font-family: var(--font-mono);
  font-weight: 600;
  letter-spacing: -0.02em;
}

.app-nav__end {
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

.app-nav__link {
  display: inline-flex;
  align-items: center;
  min-height: var(--target-min);
  padding-inline: var(--space-2);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--color-ink-muted);
  text-decoration: none;
}

.app-nav__link:hover,
.app-nav__link.router-link-active {
  color: var(--color-ink);
}

.app-main:focus {
  outline: none;
}

.app-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2) var(--space-4);
  width: min(100% - 2 * var(--gutter), var(--measure-page));
  margin-inline: auto;
  padding-block: var(--space-4);
  border-top: 1px solid var(--color-rule);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--color-ink-muted);
}

.app-footer a {
  color: inherit;
}
</style>
