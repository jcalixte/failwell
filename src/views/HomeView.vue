<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import TaskList from '@/modules/task/components/TaskList.vue'
import { adaptTextareaToSteps } from '@/modules/task/infra/adaptStepsToTextarea'
import { useTaskStore } from '@/modules/task/stores/useTask.store'
import { computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const taskStore = useTaskStore()
const router = useRouter()

const hasTask = computed(() => taskStore.tasks.length > 0)
const taskCount = computed(() => taskStore.tasks.length)

const example = `## Ship the login form
- Write the failing test | 5
- Make it pass | 15
- Refactor | 5`

const resetTasks = () => {
  if (window.confirm('Are you sure you want to clear all your tasks?')) {
    taskStore.reset()
  }
}

const extractTitleFromPaste = (
  text: string
): { title: string | null; content: string } => {
  const match = text.match(/^(#{1,6})\s+(.+?)\n+([\s\S]*)$/)
  if (match) {
    return { title: match[2].trim(), content: match[3] }
  }
  return { title: null, content: text }
}

const handlePaste = async (event?: ClipboardEvent) => {
  const clipboardText = event
    ? event.clipboardData?.getData('text')
    : await navigator.clipboard.readText()

  if (!clipboardText) {
    return
  }

  const { title, content } = extractTitleFromPaste(clipboardText)
  const steps = adaptTextareaToSteps(content)
  if (steps.length === 0) {
    return
  }

  router.push({
    name: 'new-task',
    state: {
      initialTitle: title,
      initialSteps: JSON.stringify(steps)
    }
  })
}

onMounted(() => {
  document.addEventListener('paste', handlePaste)
})

onUnmounted(() => {
  document.removeEventListener('paste', handlePaste)
})
</script>

<template>
  <div v-if="!hasTask" class="page hero">
    <section class="hero__intro" aria-labelledby="hero-title">
      <p class="eyebrow">a feedback loop for your work</p>
      <h1 id="hero-title" class="hero__title">
        <span class="hero__line">plan. run.</span>
        <span class="hero__line">fail well.</span>
      </h1>
      <p class="hero__lede">
        Write the steps of a task with the minutes you expect each to take, run
        them against the clock, then see exactly where reality drifted from the
        plan.
      </p>
      <div class="btn-row hero__actions">
        <router-link
          :to="{ name: 'new-task' }"
          class="btn btn--primary btn--lg"
        >
          <AppIcon name="plus" />
          new task
        </router-link>
        <button type="button" class="btn btn--lg" @click="handlePaste()">
          <AppIcon name="clipboard" />
          paste a list
        </button>
      </div>
    </section>

    <figure class="sample sheet">
      <figcaption class="sample__caption">
        <span class="eyebrow">step syntax</span>
        <span class="hint"
          >one step per line, minutes after the last <code>|</code></span
        >
      </figcaption>
      <pre class="sample__code"><code>{{ example }}</code></pre>
      <p class="hint sample__foot">
        Paste a list like this anywhere on this page (<kbd>Ctrl</kbd>
        <kbd>V</kbd>) to start a task from it. A leading heading becomes the
        title.
      </p>
    </figure>
  </div>

  <div v-else class="page home">
    <aside class="home__actions" aria-labelledby="home-title">
      <header class="page-header">
        <p class="eyebrow">logbook</p>
        <h1 id="home-title" class="page-title">your tasks</h1>
        <p class="page-subtitle">
          <span class="num">{{ taskCount }}</span>
          {{ taskCount === 1 ? 'task' : 'tasks' }} planned on this device.
        </p>
      </header>

      <router-link
        :to="{ name: 'new-task' }"
        class="btn btn--primary btn--lg btn--block"
      >
        <AppIcon name="plus" />
        new task
      </router-link>

      <div class="paste">
        <p class="hint">
          Or paste a markdown list anywhere here: <code>- Step | 5</code>
        </p>
        <button type="button" class="btn btn--block" @click="handlePaste()">
          <AppIcon name="clipboard" />
          paste a list
        </button>
      </div>

      <div class="home__danger">
        <button type="button" class="btn btn--ghost clear" @click="resetTasks">
          <AppIcon name="trash" :size="16" />
          clear the list
        </button>
      </div>
    </aside>

    <section class="home__list" aria-labelledby="list-title">
      <h2 id="list-title" class="eyebrow home__list-title">recent tasks</h2>
      <task-list />
    </section>
  </div>
</template>

<style scoped>
/* ---------- First run ---------- */

.hero {
  align-content: center;
  min-height: 70dvh;
  gap: var(--space-8);
}

.hero__intro {
  container-type: inline-size;
  display: grid;
  gap: var(--space-4);
  max-width: 40rem;
}

.hero__title {
  /* Each line is 10 monospace glyphs ≈ 5.7em wide after tracking: shrink to fit the column so neither line wraps. */
  font-size: min(var(--text-display), 100cqi / 5.8);
  line-height: 1;
  letter-spacing: -0.03em;
}

.hero__line {
  display: block;
  white-space: nowrap;
}

.hero__lede {
  max-width: 52ch;
  font-size: var(--text-lg);
  color: var(--color-ink-muted);
}

.hero__actions {
  margin-top: var(--space-3);
}

.sample {
  display: grid;
  overflow: hidden;
  max-width: 40rem;
}

.sample__caption {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-rule);
}

.sample__code {
  padding: var(--space-4);
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: 1.8;
  background: var(--color-surface-sunken);
}

.sample__foot {
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid var(--color-rule);
}

code {
  font-family: var(--font-mono);
  font-size: 0.92em;
}

/* ---------- With tasks ---------- */

.home {
  align-items: start;
}

.home__actions {
  display: grid;
  gap: var(--space-5);
}

.paste {
  display: grid;
  gap: var(--space-2);
}

.home__danger {
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-rule);
}

.clear {
  padding-inline: var(--space-2);
  font-weight: 400;
  color: var(--color-ink-muted);
}

.clear:hover,
.clear:focus-visible {
  color: var(--color-danger);
  background: var(--color-danger-soft);
}

.home__list {
  display: grid;
  gap: var(--space-3);
  min-width: 0;
}

@media (min-width: 48rem) {
  .home {
    grid-template-columns: minmax(15rem, 18rem) minmax(0, 1fr);
    gap: var(--space-8);
  }

  .home__actions {
    position: sticky;
    top: var(--space-5);
  }
}

@media (min-width: 64rem) {
  .hero {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    align-items: center;
  }
}
</style>
