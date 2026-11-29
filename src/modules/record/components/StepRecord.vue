<script setup lang="ts">
import { useTaskStore } from '@/modules/task/stores/useTask.store'
import { formatDiffInMinutes } from '@/shared/format-date'
import { toISODate } from '@/shared/types/date'
import { computed, nextTick, onUnmounted, ref } from 'vue'
import VarianceBar from '@/components/VarianceBar.vue'
import AppIcon from '@/components/AppIcon.vue'
import { useTaskRecordStore } from '../stores/useTaskRecordStore'
import { is10PercentOffThanEstimation } from '@/modules/record/services/compare-with-estimation'

const props = defineProps<{
  taskId: string
  stepId: string
  stepNumber: number
  isLastCompletedStep?: boolean
  /** Minutes mapped to a full VarianceBar, shared by sibling rows. */
  scale: number
}>()

const taskStore = useTaskStore()
const recordStore = useTaskRecordStore()

const record = computed(() => recordStore.getTaskRecord(props.taskId))
const step = computed(() => taskStore.getStep(props.taskId, props.stepId))
const stepRecord = computed(() =>
  recordStore.getStepRecord(props.taskId, props.stepId)
)
const isCurrentStep = computed(
  () => record.value?.currentStepId === props.stepId
)
const isInBreakTime = computed(() => !!record.value?.breakTime)

const now = ref(toISODate(new Date()))

const id = setInterval(() => {
  if (!isInBreakTime.value) {
    now.value = toISODate(new Date())
  }
}, 1000)

onUnmounted(() => clearInterval(id))

const duration = computed(() => {
  if (!stepRecord.value) {
    return null
  }

  const compareDate = new Date(
    record.value?.breakTime?.start ??
      // When in pause, it can happen to
      // have a tick where now is behind new Date().
      Math.max(new Date(now.value).getTime(), new Date().getTime())
  )

  return formatDiffInMinutes(
    stepRecord.value.start,
    stepRecord.value?.end ?? toISODate(new Date(compareDate))
  )
})

const isOffEstimation = computed(() => {
  if (
    step.value === null ||
    stepRecord.value === null ||
    duration.value === null
  ) {
    return false
  }

  return is10PercentOffThanEstimation({
    estimation: step.value.estimation,
    duration: duration.value
  })
})

// Duration editing
const isEditing = ref(false)
const editedDuration = ref(0)
const durationInputRef = ref<HTMLInputElement | null>(null)

const isEditable = computed(
  () => props.isLastCompletedStep && record.value && !record.value.end
)

function startEditing() {
  editedDuration.value = duration.value ?? 0
  isEditing.value = true
  nextTick(() => {
    durationInputRef.value?.focus()
    durationInputRef.value?.select()
  })
}

const durationButtonRef = ref<HTMLButtonElement | null>(null)

function focusDurationButton() {
  nextTick(() => durationButtonRef.value?.focus())
}

function confirmEditFromKeyboard() {
  confirmEdit()
  focusDurationButton()
}

function cancelEditFromKeyboard() {
  cancelEdit()
  focusDurationButton()
}

function confirmEdit() {
  if (editedDuration.value >= 1) {
    recordStore.updateStepDuration({
      taskId: props.taskId,
      stepId: props.stepId,
      newDurationMinutes: editedDuration.value
    })
  }
  isEditing.value = false
}

function cancelEdit() {
  isEditing.value = false
}

const isDone = computed(() => !!stepRecord.value?.end)
const isPaused = computed(() => isCurrentStep.value && isInBreakTime.value)
const isActive = computed(() => isCurrentStep.value && !isInBreakTime.value)

const status = computed(() => {
  if (isDone.value && isOffEstimation.value) {
    return { glyph: '!', label: 'done, off estimation', key: 'flagged' }
  }
  if (isDone.value) {
    return { glyph: '✓', label: 'done', key: 'done' }
  }
  if (isPaused.value) {
    return { glyph: '⏸', label: 'paused', key: 'paused' }
  }
  if (isActive.value) {
    return { glyph: '▶', label: 'in progress', key: 'active' }
  }
  return { glyph: '·', label: 'pending', key: 'pending' }
})

const delta = computed(() => {
  if (step.value === null || duration.value === null) {
    return null
  }
  return duration.value - step.value.estimation
})

const deltaLabel = computed(() => {
  if (delta.value === null) {
    return ''
  }
  if (delta.value > 0) {
    return `+${delta.value}`
  }
  if (delta.value < 0) {
    return `−${Math.abs(delta.value)}`
  }
  return '±0'
})

const isOver = computed(
  () => isOffEstimation.value && delta.value !== null && delta.value > 0
)
</script>

<template>
  <li
    v-if="step"
    class="step-record"
    :class="[`is-${status.key}`, { 'is-current': isCurrentStep }]"
    :aria-current="isCurrentStep ? 'step' : undefined"
  >
    <span class="step-record__status">
      <span class="glyph" aria-hidden="true">{{ status.glyph }}</span>
      <span class="visually-hidden">{{ status.label }}</span>
    </span>

    <span class="step-record__title">
      <span class="step-record__number num" aria-hidden="true">{{
        stepNumber
      }}</span>
      <span class="visually-hidden">step {{ stepNumber }}:</span>
      {{ step.title }}
    </span>

    <span class="step-record__cell step-record__estimation num">
      <span class="cell-label">est</span>
      {{ step.estimation }} min
    </span>

    <span class="step-record__cell step-record__actual num">
      <span class="cell-label">actual</span>
      <template v-if="stepRecord">
        <template v-if="isEditing">
          <input
            ref="durationInputRef"
            type="number"
            min="1"
            v-model.number="editedDuration"
            :aria-label="`actual minutes for ${step.title}`"
            @blur="confirmEdit"
            @keydown.enter="confirmEditFromKeyboard"
            @keydown.escape="cancelEditFromKeyboard"
            class="input duration-input"
          />
          min
        </template>
        <button
          v-else-if="isEditable"
          ref="durationButtonRef"
          type="button"
          class="duration-edit"
          :aria-label="`edit actual duration of ${step.title}: ${duration} min`"
          @click="startEditing"
        >
          {{ duration }} min
          <AppIcon name="edit" :size="14" />
        </button>
        <template v-else>{{ duration }} min</template>
      </template>
      <template v-else>
        <span class="muted" aria-hidden="true">—</span>
        <span class="visually-hidden">not started</span>
      </template>
    </span>

    <span
      class="step-record__cell step-record__delta num"
      :class="{ 'is-over': isOver }"
    >
      <template v-if="delta !== null">
        <span class="cell-label">Δ</span>
        {{ deltaLabel }}
        <span class="visually-hidden">min</span>
      </template>
    </span>

    <span class="step-record__bar">
      <VarianceBar
        :estimation="step.estimation"
        :actual="duration"
        :scale="scale"
        :running="isActive"
      />
    </span>
  </li>
</template>

<style scoped lang="scss">
.step-record {
  display: grid;
  grid-template-columns: var(--space-6) repeat(3, minmax(0, 1fr));
  grid-template-areas:
    'status title title title'
    '. est actual delta'
    '. bar bar bar';
  column-gap: var(--space-2);
  row-gap: var(--space-1);
  align-items: baseline;
  padding: var(--space-3) var(--space-3) var(--space-3) var(--space-2);
  border-bottom: 1px solid var(--color-rule);
  border-left: 3px solid transparent;
  /* The highlight hands over to the next row when a Step finishes. */
  transition:
    background-color var(--duration-fast) var(--ease-out),
    border-left-color var(--duration-fast) var(--ease-out);
}

.step-record.is-current {
  background: var(--color-primary-soft);
  border-left-color: var(--color-primary);
}

.step-record__status {
  grid-area: status;
  font-family: var(--font-mono);
  font-weight: 600;
  text-align: center;
}

.glyph {
  display: inline-block;
  min-width: 1.2em;
}

.is-pending .glyph {
  color: var(--color-ink-muted);
}

.is-active .glyph {
  color: var(--color-primary);
}

.is-done .glyph {
  color: var(--color-success);
}

.is-flagged .glyph {
  color: var(--color-signal-text);
}

.step-record__title {
  grid-area: title;
  min-width: 0;
  overflow-wrap: anywhere;
}

.step-record__number {
  margin-right: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-ink-muted);
}

.step-record__cell {
  font-size: var(--text-sm);
}

/* Narrow: numbers sit on one line under the title. */
.step-record__estimation {
  grid-area: est;
}

.step-record__actual {
  grid-area: actual;
}

.step-record__delta {
  grid-area: delta;
  justify-self: end;
}

.cell-label {
  margin-right: var(--space-1);
  font-size: var(--text-xs);
  color: var(--color-ink-muted);
}

.step-record__delta.is-over {
  color: var(--color-signal-text);
  font-weight: 600;
}

.step-record__bar {
  grid-area: bar;
  align-self: center;
  padding-top: var(--space-1);
}

.duration-edit {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: var(--target-min);
  margin-block: calc(-1 * var(--space-3));
  padding: 0 var(--space-2);
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-out);

  &:hover {
    background: var(--color-surface-sunken);
  }
}

.duration-input {
  display: inline-block;
  width: 5rem;
  min-height: var(--target-min);
  margin-block: calc(-1 * var(--space-3));
  font-family: var(--font-mono);
}

/* Wide: one ledger row, columns shared with the header via --ledger-cols. */
@container ledger (min-width: 40rem) {
  .step-record {
    grid-template-columns: var(--ledger-cols);
    grid-template-areas: none;
    align-items: center;
    row-gap: 0;
  }

  .step-record__status,
  .step-record__title,
  .step-record__estimation,
  .step-record__actual,
  .step-record__delta,
  .step-record__bar {
    grid-area: auto;
    grid-row: 1;
  }

  .step-record__status {
    grid-column: 1;
  }

  .step-record__title {
    grid-column: 2;
  }

  .step-record__estimation {
    grid-column: 3;
  }

  .step-record__actual {
    grid-column: 4;
  }

  .step-record__delta {
    grid-column: 5;
  }

  .step-record__bar {
    grid-column: 6;
    padding-top: 0;
  }

  .step-record__estimation,
  .step-record__actual,
  .step-record__delta {
    justify-self: end;
    text-align: right;
  }

  .cell-label {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
  }
}
</style>
