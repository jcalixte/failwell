<script setup lang="ts">
import { useTaskStore } from '@/modules/task/stores/useTask.store'
import { computed } from 'vue'
import { useTaskRecordStore } from '../stores/useTaskRecordStore'

const props = defineProps<{
  taskId: string
}>()

const taskStore = useTaskStore()
const taskRecordStore = useTaskRecordStore()

const task = computed(() => taskStore.getTask(props.taskId))
const record = computed(() => taskRecordStore.getRecord(props.taskId))

const numberOfFinishedSteps = computed(
  () =>
    Object.values(record.value?.stepRecords ?? {}).filter((step) => !!step.end)
      .length
)

const segments = computed(() =>
  (task.value?.steps ?? []).map((step) => {
    if (record.value?.stepRecords?.[step.id]?.end) {
      return { id: step.id, state: 'done' }
    }
    if (record.value?.currentStepId === step.id) {
      return { id: step.id, state: 'current' }
    }
    return { id: step.id, state: 'pending' }
  })
)
</script>

<template>
  <div v-if="task && record" class="record-progress">
    <p class="record-progress__label num">
      {{ numberOfFinishedSteps }} / {{ task.steps.length }}
      <span class="muted">steps</span>
    </p>
    <div class="record-progress__bar" aria-hidden="true">
      <span
        v-for="segment in segments"
        :key="segment.id"
        class="segment"
        :class="`segment--${segment.state}`"
      />
    </div>
  </div>
</template>

<style scoped>
.record-progress {
  display: grid;
  gap: var(--space-2);
  min-width: 0;
}

.record-progress__label {
  font-size: var(--text-sm);
  font-weight: 600;
}

.record-progress__bar {
  display: flex;
  gap: 2px;
  height: var(--space-2);
}

.segment {
  flex: 1 1 0;
  min-width: 2px;
  border-radius: 1px;
  background: var(--color-track);
  box-shadow: inset 0 0 0 1px var(--color-rule);
  transition: background-color var(--duration-fast) var(--ease-out);
}

.segment--done {
  background: var(--color-actual);
  box-shadow: none;
}

.segment--current {
  background: var(--color-primary-soft);
  box-shadow: inset 0 0 0 1px var(--color-actual);
}
</style>
