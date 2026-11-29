<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import { useTaskStore } from '@/modules/task/stores/useTask.store'
import { formatToShortDate } from '@/shared/format-date'

const taskStore = useTaskStore()

const stepLabel = (count: number) =>
  `${count} ${count === 1 ? 'step' : 'steps'}`
</script>

<template>
  <ul v-if="taskStore.recentTasks.length > 0" class="ledger" role="list">
    <li
      v-for="task in taskStore.recentTasks"
      :key="task.id"
      class="ledger__item"
    >
      <router-link
        :to="{ name: 'task-view', params: { id: task.id } }"
        class="ledger__row"
      >
        <span class="ledger__title">{{ task.title }}</span>
        <span class="ledger__meta">
          <time class="num" :datetime="task.date">
            {{ formatToShortDate(task.date) }}
          </time>
          <span class="ledger__sep" aria-hidden="true">·</span>
          <span class="num">{{ stepLabel(task.steps.length) }}</span>
        </span>
        <span class="ledger__estimation num">
          {{ task.totalEstimation }}<span class="ledger__unit"> min</span>
        </span>
        <AppIcon name="arrow-right" :size="18" class="ledger__arrow" />
      </router-link>
    </li>
  </ul>
</template>

<style scoped lang="scss">
.ledger {
  list-style: none;
  border-top: 1px solid var(--color-rule);
}

.ledger__item {
  border-bottom: 1px solid var(--color-rule);
}

.ledger__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  grid-template-areas:
    'title estimation arrow'
    'meta  estimation arrow';
  align-items: center;
  column-gap: var(--space-4);
  row-gap: var(--space-1);
  min-height: var(--target-lg);
  padding: var(--space-3) var(--space-2);
  color: var(--color-ink);
  text-decoration: none;
  border-radius: var(--radius-sm);
  transition: background-color var(--duration-fast) var(--ease-out);

  &:hover {
    background: var(--color-surface-sunken);
  }

  &:focus-visible {
    outline-offset: -2px;
  }

  &:focus-visible .ledger__arrow {
    opacity: 1;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover .ledger__arrow {
      opacity: 1;
    }
  }

  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    &:hover .ledger__arrow,
    &:focus-visible .ledger__arrow {
      transform: translateX(2px);
    }
  }
}

.ledger__title {
  grid-area: title;
  font-weight: 500;
  line-height: var(--leading-heading);
  overflow-wrap: anywhere;
}

.ledger__meta {
  grid-area: meta;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-ink-muted);
}

.ledger__estimation {
  grid-area: estimation;
  justify-self: end;
  font-size: var(--text-lg);
  font-weight: 600;
}

.ledger__unit {
  font-size: var(--text-xs);
  font-weight: 400;
  color: var(--color-ink-muted);
}

.ledger__arrow {
  grid-area: arrow;
  color: var(--color-ink-muted);
  opacity: 0.6;
  transition:
    opacity var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}
</style>
