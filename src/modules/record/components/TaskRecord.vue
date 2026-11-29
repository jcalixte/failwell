<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import EstimationTimeArrival from '@/components/EstimationTimeArrival.vue'
import RecordResume from '@/modules/record/components/RecordResume.vue'
import { useTaskStore } from '@/modules/task/stores/useTask.store'
import { useAppTitle } from '@/shared/useAppTitle'
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTaskRecordStore } from '../stores/useTaskRecordStore'
import RecordControls from './RecordControls.vue'
import RecordProgress from './RecordProgress.vue'
import RecordStepTable from './RecordStepTable.vue'
import RecordWatch from './RecordWatch.vue'

const props = defineProps<{
  taskId: string
}>()

const taskStore = useTaskStore()
const recordStore = useTaskRecordStore()
const router = useRouter()

const task = computed(() => taskStore.getTask(props.taskId))

onMounted(() => {
  if (task.value) {
    recordStore.syncTaskRecord(task.value)
  }
  recordStore.initRecord(props.taskId)
})

useAppTitle(task.value?.title ?? '')

const record = computed(() => recordStore.getTaskRecord(props.taskId))
const recordNotes = computed(() => recordStore.getRecordNotes(props.taskId))

const lastCompletedStepId = computed(() => {
  if (!record.value || !task.value || !record.value.currentStepId) return null

  const currentIndex = task.value.steps.findIndex(
    (s) => s.id === record.value?.currentStepId
  )

  return currentIndex > 0 ? task.value.steps[currentIndex - 1].id : null
})

type SessionState = 'ready' | 'running' | 'paused' | 'done'

const sessionState = computed<SessionState>(() => {
  if (record.value?.end) return 'done'
  if (record.value?.currentStepId) {
    return record.value.breakTime ? 'paused' : 'running'
  }
  return 'ready'
})

const STATE_DISPLAY: Record<SessionState, { glyph: string; label: string }> = {
  ready: { glyph: '·', label: 'ready' },
  running: { glyph: '▶', label: 'running' },
  paused: { glyph: '⏸', label: 'paused' },
  done: { glyph: '✓', label: 'done' }
}

const state = computed(() => STATE_DISPLAY[sessionState.value])

const updateNotes = (event: Event) => {
  recordStore.updateRecordNotes(
    props.taskId,
    (event.target as HTMLTextAreaElement).value
  )
}
</script>

<template>
  <article class="page task-record" v-if="task">
    <header class="page-header">
      <button type="button" class="back-link" @click="router.go(-1)">
        <AppIcon name="arrow-left" :size="16" />
        back
      </button>
      <h1 class="page-title">{{ task.title }}</h1>
    </header>

    <section
      v-if="record"
      class="console sheet"
      :class="`is-${sessionState}`"
      aria-label="Execution"
    >
      <div class="console__hero">
        <div class="console__clock">
          <p class="console__state" aria-live="polite">
            <span class="console__glyph" aria-hidden="true">{{
              state.glyph
            }}</span>
            {{ state.label }}
          </p>
          <record-watch :record="record" />
        </div>
        <div class="console__meta">
          <estimation-time-arrival :estimation="task.totalEstimation" />
          <record-progress :task-id="taskId" />
        </div>
      </div>
      <record-controls :task-id="taskId" :record="record" />
    </section>

    <record-resume
      v-if="record"
      :record="record"
      :total-estimation="task.totalEstimation"
    />

    <div class="work">
      <section class="work__steps" aria-labelledby="steps-title">
        <h2 id="steps-title" class="eyebrow work__title">steps</h2>
        <record-step-table
          :id="taskId"
          :steps="task.steps"
          :last-completed-step-id="lastCompletedStepId"
        />
      </section>

      <div class="field work__notes">
        <label class="label" for="record-notes">Notes</label>
        <p id="record-notes-hint" class="hint">
          Take notes while you're doing the task. It can be helpful at the end
          to retrieve your thought and see what you can improve.
        </p>
        <textarea
          name="record-notes"
          id="record-notes"
          rows="10"
          :value="recordNotes"
          aria-describedby="record-notes-hint"
          @input="updateNotes"
          class="textarea"
        ></textarea>
      </div>
    </div>
  </article>
</template>

<style lang="scss" scoped>
.back-link {
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

.console {
  display: grid;
  gap: var(--space-5);
  padding: var(--space-5);
}

.console.is-running {
  border-top: 3px solid var(--color-primary);
}

.console__hero {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4) var(--space-6);
}

.console__clock {
  display: grid;
  gap: var(--space-2);
}

.console__state {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
}

.console__glyph {
  display: inline-grid;
  place-items: center;
  width: 1.6em;
  height: 1.6em;
  border-radius: var(--radius-pill);
  background: var(--color-surface-sunken);
  letter-spacing: 0;
}

.is-running .console__state {
  color: var(--color-primary);
}

.is-running .console__glyph {
  background: var(--color-primary-soft);
}

/* The one live indicator while the clock runs: a slow, opacity-only pulse.
   Pause stops it; reduced motion keeps it static. */
@media (prefers-reduced-motion: no-preference) {
  .is-running .console__glyph {
    animation: state-pulse 2.4s var(--ease-in-out) infinite;
  }
}

.is-paused .console__state {
  color: var(--color-ink);
}

.is-paused .console__glyph {
  background: var(--color-signal-soft);
}

.is-paused :deep(.record-watch) {
  color: var(--color-ink-muted);
}

.is-done .console__state {
  color: var(--color-success);
}

.is-done .console__glyph {
  background: var(--color-success-soft);
}

.console__meta {
  display: grid;
  gap: var(--space-3);
  justify-items: start;
  min-width: min(100%, 14rem);
  padding-bottom: var(--space-2);
}

.work {
  display: grid;
  gap: var(--space-6);
}

.work__steps {
  display: grid;
  gap: var(--space-2);
  min-width: 0;
}

.work__notes {
  align-content: start;
}

@media (min-width: 64rem) {
  .work {
    grid-template-columns: minmax(0, 2fr) minmax(16rem, 1fr);
    align-items: start;
  }

  .work__notes {
    position: sticky;
    top: var(--space-4);
  }
}

@keyframes state-pulse {
  50% {
    opacity: 0.55;
  }
}
</style>
