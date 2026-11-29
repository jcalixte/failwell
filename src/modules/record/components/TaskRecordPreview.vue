<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import { computed } from 'vue'
import { useTaskRecordMetadata } from '../hooks/useTaskRecordMetadata'
import { useTaskRecordStore } from '../stores/useTaskRecordStore'

const props = defineProps<{
  taskId: string
}>()

const recordStore = useTaskRecordStore()

const taskRecord = computed(() => recordStore.getTaskRecord(props.taskId))
const { duration } = useTaskRecordMetadata(taskRecord)
const hasStarted = computed(
  () => Object.keys(taskRecord.value?.stepRecords ?? {}).length > 0
)
</script>

<template>
  <p class="task-record-preview muted">
    <AppIcon name="history" :size="16" />
    <span v-if="taskRecord?.end">
      Last record took <span class="num">{{ duration }}</span> minutes.
    </span>
    <span v-else-if="hasStarted">Session in progress.</span>
    <span v-else>No record yet.</span>
  </p>
</template>

<style scoped>
.task-record-preview {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
}
</style>
