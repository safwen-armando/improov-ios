<template>
  <div class="flex gap-3 relative input-container items-center">
    <slot name="label">
      <label v-if="label" class="grow" :for="id">
        <span class="block" :class="size === 'sm' ? 'text-base' : 'text-lg'">{{ label }}</span>
      </label>
    </slot>

    <div class="grow-0 relative">
      <label>
        <input
          class="absolute -top-20 invisible"
          :value="value"
          :name="name"
          :checked="isChecked"
          type="radio"
          :id="id"
          @input="changed"
        />
        <span
          class="block border-2 rounded-full sm:h-7 sm:w-7 h-6 w-6 border-primary-800 relative"
        />
      </label>
    </div>

    <slot name="text" />
  </div>
</template>
<script setup lang="ts">
import uniqid from 'uniqid'
import { computed } from 'vue'

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const props = withDefaults(
  defineProps<{
    modelValue?: string | null
    value?: string | number
    checked?: boolean
    name?: string
    required?: boolean
    label?: string
    id?: string | undefined
    size?: string
  }>(),
  {
    id: () => 'i-radio-' + uniqid(),
  },
)

const isChecked = computed(() => {
  return (
    props.checked || props.modelValue === props.value || (props.modelValue || props.value) === 'on'
  )
})

function changed(e: Event): void {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}
</script>
<style scoped lang="scss">
input[type='radio']:checked + span {
  @apply before:left-1 before:top-1 before:absolute before:bg-primary-800 before:content-[''] before:rounded-full sm:before:h-4 sm:before:w-4 before:h-3 before:w-3;
}
</style>
