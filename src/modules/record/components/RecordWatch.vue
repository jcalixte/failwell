<script setup lang="ts">
import type { Recordable } from '@/modules/record/interfaces/recordable'
import { toISODate } from '@/shared/types/date'
import { computed, onUnmounted, ref } from 'vue'

const props = defineProps<{
  record: Recordable
}>()

const record = computed(() => props.record)

const now = ref(toISODate(new Date()))
const id = setInterval(() => {
  now.value = toISODate(new Date())
}, 1000)
onUnmounted(() => clearInterval(id))

const timer = computed(() =>
  Math.max(
    Math.floor(
      (new Date(record.value.end ?? now.value).getTime() -
        new Date(record.value.start).getTime()) /
        1000
    ),
    0
  )
)

const minutes = computed(() =>
  Math.floor(timer.value / 60)
    .toString()
    .padStart(2, '0')
)
const seconds = computed(() => (timer.value % 60).toString().padStart(2, '0'))
</script>

<template>
  <p class="record-watch" role="timer">
    <span class="visually-hidden">elapsed</span>
    <template v-if="record.currentStepId || record.end">
      {{ minutes }}<span class="record-watch__sep">:</span>{{ seconds }}
    </template>
    <template v-else>00<span class="record-watch__sep">:</span>00</template>
  </p>
</template>

<style scoped>
.record-watch {
  font-family: var(--font-mono);
  font-size: var(--text-display);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--color-ink);
  white-space: nowrap;
}

.record-watch__sep {
  color: var(--color-ink-muted);
}
</style>
