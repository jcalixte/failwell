<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import TaskForm from '@/modules/task/components/TaskForm.vue'
import TaskNotFound from '@/modules/task/components/TaskNotFound.vue'
import { useTaskStore } from '@/modules/task/stores/useTask.store'
import { ref } from 'vue'

const props = defineProps<{ id: string }>()
const taskStore = useTaskStore()

const isMessageDisplayed = ref(true)

const task = taskStore.getTask(props.id)
</script>

<template>
  <TaskForm v-if="task" :id="task.id" :initial-task="task" heading="Edit task">
    <template #notice>
      <div v-if="isMessageDisplayed" class="notice notice--signal edit-notice">
        <p class="edit-notice__text">
          <strong class="mono" aria-hidden="true">!</strong>
          When editing a task, record will be reset.
        </p>
        <button
          type="button"
          class="btn btn--ghost btn--icon edit-notice__close"
          @click="isMessageDisplayed = false"
        >
          <AppIcon name="x" :size="18" label="dismiss notice" />
        </button>
      </div>
    </template>
  </TaskForm>
  <task-not-found v-else />
</template>

<style scoped>
.edit-notice {
  align-items: center;
  padding-block: var(--space-1);
}

.edit-notice__text {
  flex: 1;
}

.edit-notice__close {
  margin-inline-end: calc(-1 * var(--space-3));
}
</style>
