<script setup lang="ts">
import { moneyFormat } from '@/helpers/money.ts';
import type { ILabor } from '@/models/invoice.ts';
import { e } from '@/models/lang.ts';

defineProps<{
  invoiceables?: ILabor[];
  bordered?: boolean;
}>();
</script>

<template>
  <div v-if="Array.isArray(invoiceables)">
    <div
      v-for="({ amount, label }, i) in invoiceables"
      :key="i"
      :class="{ border: bordered }"
      class="flex bg-white items-center justify-between mb-1 px-2 py-1 rounded-lg"
    >
      <div class="text-sm text-gray-500">
        <div class="font-semibold">{{ label }}</div>
        <div class="text-xs text-primary-500">{{ e('on-completion') }}</div>
      </div>
      <span class="font-bold text-sm">{{ moneyFormat(amount) }}</span>
    </div>
  </div>
</template>

<style scoped></style>
