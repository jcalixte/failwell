<script setup lang="ts">
import { useTaskStore } from '@/modules/task/stores/useTask.store'
import { toISODate } from '@/shared/types/date'
import { useActiveElement, useMagicKeys, whenever } from '@vueuse/core'
import { logicAnd } from '@vueuse/math'
import { computed, onUnmounted, ref } from 'vue'
import type { TaskRecord } from '../models/task-record'
import { useTaskRecordStore } from '../stores/useTaskRecordStore'
import NewStepsForm from '@/modules/task/components/NewStepsForm.vue'
import AppIcon from '@/components/AppIcon.vue'
import type { Stepable } from '@/modules/task/interfaces/stepable'

const props = defineProps<{
  taskId: string
  record: TaskRecord
}>()

const taskStore = useTaskStore()
const recordStore = useTaskRecordStore()

const task = computed(() => taskStore.getTask(props.taskId))
const record = computed(() => props.record)

const getNextStepId = () => {
  if (!task.value) {
    return null
  }

  if (!record.value.currentStepId) {
    const [firstStep] = task.value.steps
    return firstStep.id
  }

  const currentStepIndex = task.value.steps.findIndex(
    (step) => step.id === record.value.currentStepId
  )

  const canHaveNextIndex =
    currentStepIndex >= 0 && currentStepIndex < task.value.steps.length - 1

  if (canHaveNextIndex) {
    return task.value.steps[currentStepIndex + 1].id
  }

  return null
}

const hasStarted = computed(
  () => Object.values(record.value?.stepRecords ?? {}).length > 0
)

const canStart = computed(
  () => !record.value.currentStepId && !hasStarted.value
)

const isOnLastStep = computed(
  () => !!record.value.currentStepId && getNextStepId() === null
)

const startRecording = () => {
  if (!canStart.value || !task.value) {
    return
  }

  recordStore.startStepRecord({
    taskId: props.taskId,
    stepId: task.value.steps[0].id,
    start: toISODate(new Date())
  })
}

const nextStep = () => {
  if (!task.value || !record.value.currentStepId || !record.value) {
    return
  }

  recordStore.nextStepRecord({
    taskId: record.value.taskId,
    currentStepId: record.value.currentStepId,
    nextStepId: getNextStepId(),
    tick: toISODate(new Date())
  })
}

const isAddingSteps = ref(false)
const editStepsForm = () => {
  isAddingSteps.value = true
}

const editSteps = (steps: Stepable[]) => {
  if (!record.value.currentStepId) {
    return
  }

  isAddingSteps.value = false
  taskStore.editStepsToTask(props.taskId, steps)
}

const reset = () => {
  if (window.confirm('Are you sure you want to reset the record?')) {
    recordStore.reset(props.taskId)
  }
}

const activeElement = useActiveElement()
const INPUT_MATTERS = ['INPUT', 'TEXTAREA']
const notUsingInput = computed(
  () => !INPUT_MATTERS.includes(activeElement.value?.tagName ?? '')
)

const { n, p, s } = useMagicKeys()

whenever(logicAnd(notUsingInput, n), () => {
  if (record.value?.breakTime) {
    return
  }

  nextStep()
})

whenever(logicAnd(notUsingInput, p), () => {
  if (record.value?.breakTime) {
    recordStore.resume(props.taskId)
  } else {
    recordStore.pause(props.taskId)
  }
})

whenever(logicAnd(notUsingInput, s), () => {
  startRecording()
})

onUnmounted(() => {
  recordStore.pause(props.taskId)
})
</script>

<template>
  <div class="record-controls" role="group" aria-label="Session controls">
    <div class="record-controls__main">
      <template v-if="!record || !record.end">
        <button
          v-if="canStart"
          type="button"
          class="btn btn--primary btn--lg"
          aria-keyshortcuts="s"
          @click="startRecording"
        >
          <AppIcon name="play" />
          start session
          <kbd class="shortcut">s</kbd>
        </button>
        <button
          v-else-if="!record.breakTime && record.currentStepId"
          type="button"
          class="btn btn--primary btn--lg"
          aria-keyshortcuts="n"
          @click="nextStep"
        >
          <AppIcon :name="isOnLastStep ? 'check' : 'next'" />
          {{ isOnLastStep ? 'finish' : 'next step' }}
          <kbd class="shortcut">n</kbd>
        </button>
      </template>

      <template v-if="record && record.currentStepId">
        <button
          v-if="record.breakTime"
          type="button"
          class="btn btn--primary btn--lg"
          aria-keyshortcuts="p"
          @click="recordStore.resume(taskId)"
        >
          <AppIcon name="play" />
          resume
          <kbd class="shortcut">p</kbd>
        </button>
        <button
          v-else
          type="button"
          class="btn"
          aria-keyshortcuts="p"
          @click="recordStore.pause(taskId)"
        >
          <AppIcon name="pause" />
          pause
          <kbd class="shortcut">p</kbd>
        </button>
      </template>

      <button
        v-if="!record.end && record.currentStepId"
        type="button"
        class="btn btn--ghost btn--icon"
        title="update plan"
        @click="editStepsForm"
      >
        <AppIcon name="list-plus" label="update plan" />
      </button>
    </div>

    <button
      v-if="hasStarted"
      type="button"
      class="btn btn--danger record-controls__reset"
      @click="reset"
    >
      <AppIcon name="reset" />
      reset
    </button>
  </div>
  <NewStepsForm
    v-if="task"
    :is-active="isAddingSteps"
    :initial-steps="task.steps"
    @close="isAddingSteps = false"
    @submit="editSteps"
  />
</template>

<style scoped>
.record-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.record-controls__main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}

.record-controls__reset {
  margin-inline-start: auto;
}

.shortcut {
  display: none;
}

.btn--primary .shortcut {
  border-color: color-mix(in srgb, var(--color-on-primary) 45%, transparent);
  background: transparent;
  color: var(--color-on-primary);
}

@media (min-width: 48rem) {
  .shortcut {
    display: inline-block;
  }
}
</style>
