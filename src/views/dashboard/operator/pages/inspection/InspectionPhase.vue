<template>
  <div>
    <template v-for="i in 3" :key="i">
      <ActionCard
        type="green"
        :title="`Phase ${i}`"
        class="mb-3"
        @click="$router.push({ name: 'inspection-phase', params: { renovation_id: renovationId, phase: i } })"
        :disabled="i !== 1"
      >
        <template #label>
          <div v-if="i === 1">
            <span class="rounded-lg bg-red-500 px-2 text-xs me-2">2</span>
            <span class="text-xs font-normal text-white">0 of 10 Inspected</span>
          </div>
          <span v-else class="text-primary-800 font-bold">Not Stated</span>
        </template>
      </ActionCard>
    </template>
  </div>
</template>
<script setup lang="ts">
import ActionCard from '@/components/ActionCard.vue';
defineProps<{ renovationId: number }>();
</script>
