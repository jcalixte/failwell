<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import EstimationTimeArrival from '@/components/EstimationTimeArrival.vue'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { Stepable } from '../interfaces/stepable'
import type { Taskable } from '../interfaces/taskable'
import { Task } from '../models/task'
import { useTaskStore } from '../stores/useTask.store'
import StepInput from './StepInput.vue'
import { exampleSteps } from '@/modules/task/examples/steps'

const store = useTaskStore()
const router = useRouter()
const props = withDefaults(
  defineProps<{
    id: string
    initialTask?: Taskable
    initialSteps?: Stepable[]
    initialTitle?: string
    heading?: string
  }>(),
  {
    initialTask: undefined,
    initialSteps: undefined,
    initialTitle: undefined,
    heading: 'New task'
  }
)
const id = computed(() => props.id)
const hasTasks = computed(() => store.tasks.length > 0)

const steps = ref<Stepable[]>(
  props.initialSteps?.length
    ? props.initialSteps
    : props.initialTask
      ? Task.fromTaskable(props.initialTask).steps
      : hasTasks.value
        ? []
        : exampleSteps
)

const title = ref(props.initialTitle ?? props.initialTask?.title ?? '')
const link = ref(props.initialTask?.link ?? '')

const totalEstimation = computed(() =>
  steps.value.map((step) => step.estimation).reduce((a, b) => a + b, 0)
)

const longestStep = computed(() =>
  Math.max(0, ...steps.value.map((step) => step.estimation))
)

/* Floor keeps a 0-minute step visible as a sliver instead of vanishing. */
const MIN_BAR_RATIO = 0.01
const barRatio = (estimation: number) =>
  longestStep.value > 0
    ? Math.max(estimation / longestStep.value, MIN_BAR_RATIO)
    : MIN_BAR_RATIO

const backTo = computed(() =>
  props.initialTask
    ? { name: 'task-view', params: { id: props.initialTask.id } }
    : { name: 'home' }
)

const saveTask = () => {
  const task = new Task(id.value, title.value, props.initialTask?.stepHistory)

  if (link.value) {
    task.link = link.value
  }
  task.newSteps(steps.value)

  if (!Task.validate(task)) {
    return false
  }

  store.saveTask(task)
  router.push({
    name: 'task-view',
    params: {
      id: id.value
    }
  })
}

const isValid = computed(() => title.value.trim() && steps.value.length > 0)
</script>

<template>
  <div class="page task-form">
    <header class="page-header">
      <router-link :to="backTo" class="back-link">
        <AppIcon name="back" :size="16" />
        {{ initialTask ? 'back to task' : 'all tasks' }}
      </router-link>
      <h1 class="page-title">{{ heading }}</h1>
    </header>

    <slot name="notice" />

    <form class="task-form__form" @submit.prevent="saveTask">
      <div class="task-form__meta">
        <div class="field">
          <label class="label" for="title">Title</label>
          <input
            class="input"
            type="text"
            id="title"
            v-model="title"
            autocomplete="off"
            required
            autofocus
          />
        </div>
        <div class="field">
          <label class="label" for="link">Task link</label>
          <input
            class="input"
            type="url"
            id="link"
            v-model="link"
            placeholder="https://"
          />
        </div>
      </div>

      <div class="editor">
        <step-input v-model="steps" class="editor__input" />

        <section class="editor__preview" aria-labelledby="plan-preview-title">
          <h2 id="plan-preview-title" class="eyebrow">plan preview</h2>
          <ol v-if="steps.length" role="list" class="preview-list">
            <li
              v-for="(step, index) in steps"
              :key="step.id"
              class="preview-row"
            >
              <span class="preview-row__index num muted">{{ index + 1 }}</span>
              <span class="preview-row__title">{{ step.title }}</span>
              <span class="preview-row__est num"
                >{{ step.estimation }} min</span
              >
              <span
                class="preview-row__bar"
                aria-hidden="true"
                :style="{ transform: `scaleX(${barRatio(step.estimation)})` }"
              />
            </li>
          </ol>
          <p v-else class="hint preview-empty">
            Write a step like <code>- read the issue | 5</code> and it shows up
            here.
          </p>
          <footer class="preview-total">
            <span class="eyebrow">total</span>
            <estimation-time-arrival :estimation="totalEstimation" />
          </footer>
        </section>
      </div>

      <div class="btn-row task-form__actions">
        <button
          class="btn btn--primary btn--lg"
          type="submit"
          :disabled="!isValid"
          :aria-describedby="isValid ? undefined : 'save-hint'"
        >
          <AppIcon name="check" />
          save
        </button>
        <p v-if="!isValid" id="save-hint" class="hint">
          Add a title and at least one step to save.
        </p>
      </div>
    </form>
  </div>
</template>

<style scoped lang="scss">
.task-form__form {
  display: grid;
  gap: var(--space-6);
}

.task-form__meta {
  display: grid;
  gap: var(--space-4);

  @media (min-width: 48rem) {
    grid-template-columns: 3fr 2fr;
  }
}

.editor {
  display: grid;
  gap: var(--space-5);
  align-items: start;

  @media (min-width: 56rem) {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  }
}

.editor__input {
  min-width: 0;
}

.editor__preview {
  display: grid;
  gap: var(--space-3);
  min-width: 0;
  padding: var(--space-4);
  border: 1px solid var(--color-rule);
  border-radius: var(--radius-md);
  background: var(--color-surface);

  @media (min-width: 56rem) {
    position: sticky;
    top: var(--space-4);
    /* Line up with the textarea, under the "Steps" label. */
    margin-top: calc(var(--text-sm) * var(--leading-body) + var(--space-2));
  }
}

.preview-list {
  display: grid;
}

.preview-row {
  display: grid;
  grid-template-columns: 2ch minmax(0, 1fr) auto;
  column-gap: var(--space-3);
  row-gap: var(--space-1);
  align-items: baseline;
  padding-block: var(--space-2);
  border-bottom: 1px solid var(--color-rule);
}

.preview-row__index {
  font-size: var(--text-xs);
  text-align: right;
}

.preview-row__title {
  font-size: var(--text-sm);
  overflow-wrap: anywhere;
}

.preview-row__est {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-ink);
}

/* Solid, square-ended fill: reads as a measured plan, not a loading skeleton. */
.preview-row__bar {
  grid-column: 2 / -1;
  height: 0.375rem;
  background: var(--color-actual);
  /* scaleX, not width: resizing stays on the compositor while typing. */
  transform-origin: left center;
  transition: transform var(--duration-slow) var(--ease-in-out);
}

@media (prefers-reduced-motion: reduce) {
  .preview-row__bar {
    transition: none;
  }
}

.preview-empty code {
  font-family: var(--font-mono);
  color: var(--color-ink);
}

.preview-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.task-form__actions {
  gap: var(--space-4);
}
</style>
