<script setup lang="ts">
import { computed } from 'vue'

/*
 * Plan vs actual for one Step, drawn like a row of a standardized-work chart:
 * the Estimation is an outlined track, the actual duration fills it, and any
 * overrun spills past the track's end in hatched amber. Bars share `scale`
 * so rows stay comparable. Purely visual: pair it with the numbers in text.
 */
const props = withDefaults(
  defineProps<{
    estimation: number
    actual?: number | null
    /** Minutes that map to 100% width. Use the largest value among sibling rows. */
    scale: number
    running?: boolean
  }>(),
  { actual: null, running: false }
)

const pct = (minutes: number) =>
  props.scale > 0 ? Math.min(100, (minutes / props.scale) * 100) : 0

const trackWidth = computed(() => pct(props.estimation))
const withinWidth = computed(() =>
  pct(Math.min(props.actual ?? 0, props.estimation))
)
const overWidth = computed(() =>
  pct(Math.max((props.actual ?? 0) - props.estimation, 0))
)
const isOver = computed(() => overWidth.value > 0)
</script>

<template>
  <div
    class="variance-bar"
    :class="{ 'is-running': running, 'is-over': isOver }"
    aria-hidden="true"
  >
    <div class="variance-bar__track" :style="{ width: `${trackWidth}%` }">
      <div
        class="variance-bar__actual"
        :style="{ width: trackWidth ? `${(withinWidth / trackWidth) * 100}%` : '0' }"
      />
    </div>
    <div
      v-if="isOver"
      class="variance-bar__over"
      :style="{ width: `${overWidth}%` }"
    />
  </div>
</template>

<style scoped>
.variance-bar {
  --bar-height: 0.5rem;

  display: flex;
  align-items: center;
  width: 100%;
  height: var(--bar-height);
}

.variance-bar__track {
  height: 100%;
  min-width: 2px;
  border-radius: var(--radius-xs) 0 0 var(--radius-xs);
  background: var(--color-track);
  box-shadow: inset 0 0 0 1px var(--color-rule);
  overflow: hidden;
}

.variance-bar:not(.is-over) .variance-bar__track {
  border-radius: var(--radius-xs);
}

.variance-bar__actual {
  height: 100%;
  background: var(--color-actual);
  transition: width var(--duration-slow) var(--ease-out);
}

.variance-bar__over {
  height: 100%;
  border-radius: 0 var(--radius-xs) var(--radius-xs) 0;
  /* Hatching keeps the overrun legible without relying on colour. */
  background: repeating-linear-gradient(
    -45deg,
    var(--color-signal-fill) 0 3px,
    color-mix(in srgb, var(--color-signal-fill) 55%, transparent) 3px 6px
  );
  transition: width var(--duration-slow) var(--ease-out);
}

.is-running .variance-bar__actual,
.is-running .variance-bar__over {
  animation: bar-breathe 2s ease-in-out infinite;
}

@keyframes bar-breathe {
  50% {
    opacity: 0.7;
  }
}
</style>
