<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  estimation: number
}>()
const label = computed(() => `${props.estimation} minutes`)
</script>

<template>
  <span class="estimation-time-arrival tags">
    <span class="tag tag--key">est</span>
    <span class="tag tag--value" data-test="tag-label">{{ label }}</span>
  </span>
</template>

<style scoped>
.estimation-time-arrival {
  display: inline-flex;
  align-items: stretch;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  overflow: hidden;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: 1.2;
  white-space: nowrap;
}

.tag {
  padding: var(--space-1) var(--space-3);
}

.tag--key {
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.tag--value {
  background: var(--color-surface);
  color: var(--color-ink);
  font-weight: 700;
}
</style>
