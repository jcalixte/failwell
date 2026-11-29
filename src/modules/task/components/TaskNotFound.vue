<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
</script>

<template>
  <section class="not-found" aria-labelledby="not-found-title">
    <p class="not-found__glyph" aria-hidden="true">?</p>
    <p class="eyebrow">404 · task</p>
    <h1 id="not-found-title" class="not-found__title">Task not found.</h1>
    <p class="muted not-found__text">
      It may have been cleared from this device, or the link is wrong. Your
      tasks live only in this browser.
    </p>
    <router-link :to="{ name: 'home' }" class="btn btn--primary">
      <AppIcon name="arrow-left" />
      back to your tasks
    </router-link>
  </section>
</template>

<style scoped>
.not-found {
  width: min(100% - 2 * var(--gutter), var(--measure-narrow));
  margin-inline: auto;
  padding-block: var(--space-9);
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  text-align: center;
}

.not-found__glyph {
  display: grid;
  place-items: center;
  width: var(--target-lg);
  height: var(--target-lg);
  margin-bottom: var(--space-2);
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-md);
  font-family: var(--font-mono);
  font-size: var(--text-xl);
  color: var(--color-ink-muted);
}

.not-found__title {
  font-size: var(--text-2xl);
}

.not-found__text {
  max-width: 36ch;
  margin-bottom: var(--space-3);
}
</style>
