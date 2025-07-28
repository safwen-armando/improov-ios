<script setup lang="ts">
withDefaults(
  defineProps<{
    amount: number;
    split?: boolean;
  }>(),
  {
    split: true
  }
);
function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}
</script>

<template>
  <div class="text-black" :class="{ 'flex items-center': split }">
    <span>$</span>
    <span class="flex-1 text-right">{{ formatCurrency(amount) }}</span>
  </div>
</template>

<style scoped lang="scss"></style>
