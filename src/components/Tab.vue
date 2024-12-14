<template>
  <div class="border-b border-gray-200">
    <nav class="flex space-x-2" aria-label="Tabs" role="tablist">
      <button
        v-for="(val, key) in content"
        :key="key"
        type="button"
        class="py-2 px-1 inline-flex -mb-[1px] items-center gap-x-2 border-b-2 border-transparent text-sm whitespace-nowrap text-gray-500 hover:text-primary-500 focus:outline-none"
        :class="{ 'text-primary-500 border-primary-500': active === key }"
        @click="active = key as string"
        role="tab"
        v-html="typeof val === 'string' ? val : val.label"
      />
    </nav>
  </div>
  <div class="mt-3 tab-content">
    <div
      v-for="(val, key) in content"
      :key="`${key}-tab`"
      id="tabs-with-underline-1"
      role="tabpanel"
      aria-labelledby="tabs-with-underline-item-1"
    >
      <p v-if="typeof val === 'string'" v-show="active === key" class="text-gray-500 dark:text-gray-400">
        <slot :name="key" />
      </p>
      <component v-else v-show="active === key" :is="val.component" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import type { TComponentContent } from '@/models/tab';

const props = defineProps<{
  content: TComponentContent;
}>();

const active = ref<string>(Object.keys(props.content)[0]);
</script>
<style scoped lang="scss"></style>
