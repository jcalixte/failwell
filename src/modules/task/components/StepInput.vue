<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  adaptStepsToTextarea,
  adaptTextareaToSteps
} from '../infra/adaptStepsToTextarea'
import type { Stepable } from '../interfaces/stepable'

const props = withDefaults(
  defineProps<{
    modelValue: Stepable[]
    size?: 'large' | 'small'
  }>(),
  {
    size: 'large'
  }
)

const emit = defineEmits<{
  (event: 'update:modelValue', payload: Stepable[]): void
}>()

const rows = computed(() => (props.size === 'large' ? 15 : 5))
const rawSteps = ref(adaptStepsToTextarea(props.modelValue))

const stepsTextarea = computed({
  get() {
    return rawSteps.value
  },
  set(value) {
    rawSteps.value = value

    emit('update:modelValue', adaptTextareaToSteps(value))
  }
})
</script>

<template>
  <div class="step-input field">
    <label class="label" for="steps">Steps</label>
    <textarea
      id="steps"
      name="steps"
      v-model="stepsTextarea"
      :rows="rows"
      class="textarea textarea--code"
      placeholder="- step | estimation"
      aria-describedby="steps-hint"
      spellcheck="false"
    ></textarea>
    <p id="steps-hint" class="hint">
      One step per line: <code>- step title | minutes</code>. Indent a line to
      split the step above into sub-steps.
    </p>
  </div>
</template>

<style scoped>
.step-input code {
  font-family: var(--font-mono);
  font-size: 0.95em;
  padding: 0 var(--space-1);
  border-radius: var(--radius-xs);
  background: var(--color-surface-sunken);
  color: var(--color-ink);
}
</style>
