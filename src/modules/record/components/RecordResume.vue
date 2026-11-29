<script setup lang="ts">
import { useTaskRecordMetadata } from '@/modules/record/hooks/useTaskRecordMetadata'
import type { Recordable } from '@/modules/record/interfaces/recordable'
import { computed } from 'vue'

const props = defineProps<{
  record: Recordable
  totalEstimation: number
}>()

const record = computed(() => props.record)
const { duration } = useTaskRecordMetadata(record)

const isSuperiorToEstimation = computed(() => {
  if (!duration.value) {
    return false
  }

  return duration.value > props.totalEstimation
})

const variance = computed(() => duration.value - props.totalEstimation)

const varianceLabel = computed(() => {
  const minutes = variance.value
  const sign = minutes > 0 ? '+' : minutes < 0 ? '−' : '±'
  const absolute = Math.abs(minutes)
  if (!props.totalEstimation) {
    return `${sign}${absolute} min`
  }
  const percent = Math.round((absolute / props.totalEstimation) * 100)
  return `${sign}${absolute} min (${sign}${percent}%)`
})
</script>

<template>
  <Transition name="ceremony">
    <section
      class="record-resume sheet"
      :class="isSuperiorToEstimation ? 'is-over' : 'is-within'"
      v-if="record.end"
      aria-labelledby="record-resume-title"
    >
      <header class="record-resume__head">
        <p class="eyebrow">closing ceremony</p>
        <h2 id="record-resume-title" class="record-resume__title">
          <span class="record-resume__glyph" aria-hidden="true">{{
            isSuperiorToEstimation ? '!' : '✓'
          }}</span>
          {{ isSuperiorToEstimation ? 'over the plan' : 'within the plan' }}
        </h2>
      </header>

      <dl class="record-resume__figures">
        <div>
          <dt class="eyebrow">took</dt>
          <dd class="num">{{ duration }} min</dd>
        </div>
        <div>
          <dt class="eyebrow">planned</dt>
          <dd class="num">{{ totalEstimation }} min</dd>
        </div>
        <div class="record-resume__variance">
          <dt class="eyebrow">variance</dt>
          <dd class="num">{{ varianceLabel }}</dd>
        </div>
      </dl>

      <p class="record-resume__sentence muted">
        The task took {{ duration }} minutes instead of
        {{ totalEstimation }} minutes.
      </p>
    </section>
  </Transition>
</template>

<style scoped>
.record-resume {
  display: grid;
  gap: var(--space-4);
  padding: var(--space-5);
  border-left: 4px solid var(--accent);
}

.is-over {
  --accent: var(--color-signal-fill);
  --accent-text: var(--color-signal-text);
  --accent-soft: var(--color-signal-soft);
}

.is-within {
  --accent: var(--color-success);
  --accent-text: var(--color-success);
  --accent-soft: var(--color-success-soft);
}

.record-resume__head {
  display: grid;
  gap: var(--space-1);
}

.record-resume__title {
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
  font-size: var(--text-xl);
  color: var(--accent-text);
}

.record-resume__glyph {
  display: inline-grid;
  place-items: center;
  width: 1.4em;
  height: 1.4em;
  border-radius: var(--radius-pill);
  background: var(--accent-soft);
  font-size: var(--text-base);
}

.record-resume__figures {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4) var(--space-6);
}

.record-resume__figures dd {
  font-size: var(--text-xl);
  font-weight: 600;
}

.record-resume__variance dd {
  color: var(--accent-text);
}

.record-resume__sentence {
  font-size: var(--text-sm);
}

/*
 * Signature moment: the closing ceremony rises in once, when the last Step
 * finishes. No `appear`, so a finished record renders instantly on revisit.
 */
.ceremony-enter-active {
  transition:
    opacity var(--duration-signature) var(--ease-out),
    transform var(--duration-signature) var(--ease-out);
}

.ceremony-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

@media (prefers-reduced-motion: reduce) {
  .ceremony-enter-from {
    transform: none;
  }
}
</style>
