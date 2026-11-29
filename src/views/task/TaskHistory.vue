<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import EstimationTimeArrival from '@/components/EstimationTimeArrival.vue'
import { adaptStepsToTextarea } from '@/modules/task/infra/adaptStepsToTextarea'
import { useTaskStore } from '@/modules/task/stores/useTask.store'
import { logicOr } from '@vueuse/math'
import { useMagicKeys, usePreferredDark, whenever } from '@vueuse/core'
import { computed, ref } from 'vue'

const props = defineProps<{
  id: string
}>()
const taskStore = useTaskStore()

const task = computed(() => taskStore.getTask(props.id))
const currentIndex = ref(0)
const prev = computed(() =>
  adaptStepsToTextarea(task.value?.stepHistory[currentIndex.value] || [])
)
const current = computed(() =>
  adaptStepsToTextarea(task.value?.stepHistory[currentIndex.value + 1] || [])
)
const goToPrev = () => {
  currentIndex.value = Math.max(0, currentIndex.value - 1)
}

const goToNext = () => {
  if (!task.value?.stepHistory) {
    return
  }

  currentIndex.value = Math.min(
    task.value?.stepHistory.length - 2 || 0,
    currentIndex.value + 1
  )
}

const isPrevDisabled = computed(() => currentIndex.value === 0)
const isNextDisabled = computed(
  () =>
    task.value?.stepHistory &&
    currentIndex.value === task.value?.stepHistory.length - 2
)

const revisionCount = computed(() => task.value?.stepHistory.length ?? 0)

const isDark = usePreferredDark()
const diffTheme = computed(() => (isDark.value ? 'dark' : 'light'))

const { n, p, right, left } = useMagicKeys()

whenever(logicOr(p, left), () => {
  goToPrev()
})

whenever(logicOr(n, right), () => {
  goToNext()
})
</script>

<template>
  <div v-if="task" class="page task-history">
    <header class="page-header">
      <router-link :to="{ name: 'task-view', params: { id } }" class="back-link">
        <AppIcon name="back" :size="16" />
        back to task
      </router-link>
      <p class="eyebrow">plan history</p>
      <h1 class="page-title">{{ task.title }}</h1>
      <div>
        <estimation-time-arrival :estimation="task.totalEstimation" />
      </div>
    </header>

    <template v-if="revisionCount > 1">
      <div class="revision-bar">
        <div class="revision-nav">
          <button
            type="button"
            class="btn btn--icon"
            :disabled="isPrevDisabled"
            @click="goToPrev"
          >
            <AppIcon name="arrow-left" label="previous revision" />
          </button>
          <p class="revision-nav__label" aria-live="polite">
            <span class="num">revision {{ currentIndex + 2 }} of {{ revisionCount }}</span>
            <span class="muted revision-nav__sub">
              compared with revision {{ currentIndex + 1 }}
            </span>
          </p>
          <button
            type="button"
            class="btn btn--icon"
            :disabled="!!isNextDisabled"
            @click="goToNext"
          >
            <AppIcon name="arrow-right" label="next revision" />
          </button>
        </div>
        <p class="hint revision-keys">
          <kbd>p</kbd> <kbd>←</kbd> previous · <kbd>n</kbd> <kbd>→</kbd> next
        </p>
      </div>

      <div class="sheet diff-sheet">
        <Diff
          mode="split"
          :theme="diffTheme"
          language="markdown"
          :prev="prev"
          :current="current"
        />
      </div>
    </template>

    <section v-else class="sheet sheet__body empty-state">
      <p class="empty-state__glyph mono" aria-hidden="true">·</p>
      <h2 class="empty-state__title">No history yet.</h2>
      <p class="muted">
        This plan has a single revision. Each time you edit its steps, the
        change shows up here side by side.
      </p>
      <router-link :to="{ name: 'edit-task', params: { id } }" class="btn">
        <AppIcon name="edit" />
        edit steps
      </router-link>
    </section>
  </div>
</template>

<style scoped>
.revision-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.revision-nav {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.revision-nav__label {
  display: grid;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 600;
  text-align: center;
}

.revision-nav__sub {
  font-size: var(--text-xs);
  font-weight: 400;
}

.revision-keys {
  display: none;
}

@media (hover: hover) and (pointer: fine) {
  .revision-keys {
    display: block;
  }
}

.diff-sheet {
  overflow-x: auto;
  padding: var(--space-2);
}

.empty-state {
  display: grid;
  justify-items: start;
  gap: var(--space-3);
}

.empty-state__glyph {
  font-size: var(--text-xl);
  color: var(--color-ink-muted);
  line-height: 1;
}

.empty-state__title {
  font-size: var(--text-lg);
}
</style>
