<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import type { Stepable } from '@/modules/task/interfaces/stepable'
import { onMounted, ref, watch } from 'vue'
import StepInput from './StepInput.vue'

const props = defineProps<{
  isActive: boolean
  initialSteps: Stepable[]
}>()

const emits = defineEmits<{
  (event: 'submit', steps: Stepable[]): void
  (event: 'close'): void
}>()

const steps = ref<Stepable[]>(props.initialSteps)
const dialog = ref<HTMLDialogElement | null>(null)

watch(props.initialSteps, (initialSteps) => {
  steps.value = initialSteps
})

const syncDialog = (isActive: boolean) => {
  const element = dialog.value
  if (!element) {
    return
  }

  if (isActive && !element.open) {
    element.showModal?.()
  } else if (!isActive && element.open) {
    element.close?.()
  }
}

watch(() => props.isActive, syncDialog, { flush: 'post' })
onMounted(() => syncDialog(props.isActive))

// Fires for Escape, the close button and close() alike, so the parent's
// isActive always follows the dialog.
const onClose = () => {
  if (props.isActive) {
    emits('close')
  }
}

const onBackdropClick = (event: MouseEvent) => {
  if (event.target !== dialog.value || !dialog.value) {
    return
  }
  const rect = dialog.value.getBoundingClientRect()
  const inside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom
  if (!inside) {
    emits('close')
  }
}

const save = () => {
  emits('submit', steps.value)
}
</script>

<template>
  <dialog
    ref="dialog"
    class="dialog new-step-form"
    aria-labelledby="new-steps-title"
    @close="onClose"
    @click="onBackdropClick"
  >
    <header class="dialog__head">
      <h2 id="new-steps-title" class="dialog__title">Update plan</h2>
      <button
        type="button"
        class="btn btn--ghost btn--icon"
        @click="$emit('close')"
      >
        <AppIcon name="x" label="close" />
      </button>
    </header>
    <div class="dialog__body">
      <p class="notice">
        Current record will start from the first unfinished step.
      </p>
      <step-input v-if="isActive" v-model="steps" size="large" />
    </div>
    <footer class="dialog__foot">
      <button type="button" class="btn btn--ghost" @click="$emit('close')">
        cancel
      </button>
      <button type="button" class="btn btn--primary" @click="save">
        <AppIcon name="check" />
        update plan
      </button>
    </footer>
  </dialog>
</template>

<style scoped>
.new-step-form {
  overflow-y: auto;
}
</style>
