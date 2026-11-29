<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import EstimationTimeArrival from '@/components/EstimationTimeArrival.vue'
import TaskRecordPreview from '@/modules/record/components/TaskRecordPreview.vue'
import TaskNotFound from '@/modules/task/components/TaskNotFound.vue'
import { useCopyRecord } from '@/modules/record/hooks/useCopyRecord.hook'
import { useTaskStore } from '@/modules/task/stores/useTask.store'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import RecordStepTable from '@/modules/record/components/RecordStepTable.vue'

const props = defineProps<{
  id: string
}>()

const router = useRouter()
const taskStore = useTaskStore()

const task = computed(() => taskStore.getTask(props.id))

const deleteTask = () => {
  if (window.confirm('Are you sure you want to delete this task?')) {
    taskStore.remove(props.id)
    router.replace({
      name: 'home'
    })
  }
}

const { canShareTask, taskCopied, shareTask } = useCopyRecord(task)
</script>

<template>
  <div class="page task-view" v-if="task">
    <router-link :to="{ name: 'home' }" class="back-link">
      <AppIcon name="back" :size="16" />
      all tasks
    </router-link>

    <div class="task-actions">
      <router-link
        :to="{
          name: 'record-view',
          params: { taskId: id }
        }"
        class="btn btn--primary btn--lg"
      >
        <AppIcon name="play" />
        start session
      </router-link>

      <div class="toolbar" role="group" aria-label="task actions">
        <router-link
          :to="{ name: 'history-task', params: { id } }"
          class="btn btn--ghost toolbar__btn"
          title="plan history"
        >
          <AppIcon name="history" />
          <span class="toolbar__label">history</span>
        </router-link>
        <router-link
          :to="{ name: 'edit-task', params: { id } }"
          class="btn btn--ghost toolbar__btn"
          title="edit task"
        >
          <AppIcon name="edit" />
          <span class="toolbar__label">edit</span>
        </router-link>
        <router-link
          :to="{ name: 'duplicate-task', params: { id } }"
          class="btn btn--ghost toolbar__btn"
          title="duplicate task"
        >
          <AppIcon name="copy" />
          <span class="toolbar__label">duplicate</span>
        </router-link>
        <button
          v-if="canShareTask"
          type="button"
          class="btn btn--ghost toolbar__btn share-task"
          title="copy as image"
          @click="shareTask"
        >
          <AppIcon :name="taskCopied ? 'check' : 'share'" />
          <span class="toolbar__label">{{
            taskCopied ? 'copied' : 'share'
          }}</span>
        </button>
        <span class="toolbar__divider" aria-hidden="true"></span>
        <button
          type="button"
          class="btn btn--danger toolbar__btn delete-task"
          title="delete task"
          @click="deleteTask"
        >
          <AppIcon name="trash" />
          <span class="toolbar__label">delete</span>
        </button>
      </div>
      <p class="visually-hidden" role="status">
        {{ taskCopied ? 'Task copied to the clipboard as an image.' : '' }}
      </p>
    </div>

    <article class="task-sheet" :id="`task-${id}`">
      <header class="task-sheet__head">
        <h1 class="page-title">{{ task.title }}</h1>
        <div class="task-sheet__meta">
          <estimation-time-arrival :estimation="task.totalEstimation" />
          <a
            v-if="task.link"
            :href="task.link"
            target="_blank"
            rel="noopener noreferrer"
            class="task-link"
          >
            task link
            <AppIcon name="external-link" :size="16" />
            <span class="visually-hidden">(opens in a new tab)</span>
          </a>
        </div>
      </header>
      <task-record-preview :task-id="id" />
      <record-step-table :id="id" :steps="task.steps" />
    </article>
  </div>
  <task-not-found v-else />
</template>

<style scoped lang="scss">
.task-view {
  gap: var(--space-5);
}

.back-link {
  margin-bottom: calc(-1 * var(--space-4));
}

.task-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1);
}

.toolbar__btn {
  padding-inline: var(--space-3);
}

/* Icon-only on small screens: the label stays for assistive tech. */
.toolbar__label {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}

@media (min-width: 48rem) {
  .toolbar__label {
    position: static;
    width: auto;
    height: auto;
    margin: 0;
    overflow: visible;
    clip: auto;
  }
}

.toolbar__divider {
  width: 1px;
  height: var(--space-6);
  margin-inline: var(--space-2);
  background: var(--color-rule);
}

/* Exported to an image by useCopyRecord: keep it a clean, self-contained sheet. */
.task-sheet {
  display: grid;
  gap: var(--space-5);
  min-width: 0;
  padding: var(--space-5);
  border: 1px solid var(--color-rule);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-ink);
  box-shadow: var(--shadow-sheet);

  @media (min-width: 48rem) {
    padding: var(--space-6);
  }
}

.task-sheet__head {
  display: grid;
  gap: var(--space-3);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-rule);
}

.task-sheet__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.task-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: var(--target-min);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}
</style>
