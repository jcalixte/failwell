<script setup lang="ts">
import type { Stepable } from '@/modules/task/interfaces/stepable'
import StepRecord from '@/modules/record/components/StepRecord.vue'
import { useTaskRecordStore } from '@/modules/record/stores/useTaskRecordStore'
import { formatDiffInMinutes } from '@/shared/format-date'
import { computed } from 'vue'

const props = defineProps<{
  id: string
  steps: Stepable[]
  lastCompletedStepId?: string | null
}>()

const recordStore = useTaskRecordStore()

/*
 * Shared VarianceBar scale: the largest of every estimation and every
 * finished actual. A running Step may overflow it; its bar clips at 100%
 * while the text keeps the real number.
 */
const scale = computed(() => {
  const estimations = props.steps.map((step) => step.estimation)
  const actuals = props.steps.map((step) => {
    const stepRecord = recordStore.getStepRecord(props.id, step.id)
    return stepRecord?.end
      ? formatDiffInMinutes(stepRecord.start, stepRecord.end)
      : 0
  })
  return Math.max(1, ...estimations, ...actuals)
})
</script>

<template>
  <div class="record-step-table">
    <div class="ledger-head eyebrow" aria-hidden="true">
      <span></span>
      <span>step</span>
      <span class="ledger-head__num">est</span>
      <span class="ledger-head__num">actual</span>
      <span class="ledger-head__num">Δ</span>
      <span>plan vs actual</span>
    </div>
    <ol role="list" class="ledger" aria-label="Steps">
      <step-record
        v-for="(step, key) in steps"
        :task-id="id"
        :key="step.id"
        :step-id="step.id"
        :step-number="key + 1"
        :is-last-completed-step="
          !!lastCompletedStepId && step.id === lastCompletedStepId
        "
        :scale="scale"
      />
    </ol>
  </div>
</template>

<style scoped>
.record-step-table {
  --ledger-cols: var(--space-6) minmax(0, 1fr) 4.5rem 5.5rem 3rem
    minmax(6rem, 10rem);

  container: ledger / inline-size;
  min-width: 0;
  border-top: 1px solid var(--color-ink);
}

.ledger-head {
  display: none;
}

@container ledger (min-width: 40rem) {
  .ledger-head {
    display: grid;
    grid-template-columns: var(--ledger-cols);
    column-gap: var(--space-2);
    padding: var(--space-2) var(--space-3) var(--space-2) var(--space-2);
    border-bottom: 1px solid var(--color-rule);
    border-left: 3px solid transparent;
  }
}

.ledger-head__num {
  text-align: right;
}
</style>
