<template>
  <!--  Example 1-->
  <ActionCard type="green" title="Day 4" subtitle="Wednesday, March 21, 2024" expand>
    <template #content>
      <p class="bg-white rounded-b-lg pb-2 text-base-300 text-sm sm:text-xl text-center">
        Lorem ipsum dolor sit amet consectetur. Mattis ut hac nibh vitae viverra tellus mi id. A magna cum eu venenatis.
      </p>
    </template>
  </ActionCard>
  <!--End Of Example 1-->

  <br />
  <!--  Example 2-->
  <ActionCard type="green" title="Phase 1">
    <template #label>
      <span class="bg-red-500 rounded-full text-xs px-2">1</span>
      <span class="text-sm ms-3">0 of 10 Inspected</span>
    </template>
  </ActionCard>
  <!--End Of Example 2-->

  <br />
  <!--  Example 3-->
  <ActionCard type="green" title="Phase 1" disabled />
  <!--End Of Example 3-->

  <br />
  <!--  Example 4-->
  <ActionCard
    type="orange-bg"
    title="Property to Work"
    bg-color="bg-orange-250"
    subtitle="Close properties and ready for selling"
    no-action
  >
    <template #label>
      <span class="text-red-600 font-bold">None</span>
    </template>
  </ActionCard>
  <!--End Of Example 4-->

  <br />
  <!--  Example 5-->
  <ActionCard type="primary-bg" title="Property to Work" subtitle="Close properties and ready for selling" no-action>
    <template #label>
      <Button class="px-3">See Calendar</Button>
    </template>
  </ActionCard>
  <!--End Of Example 5-->

  <br />
  <!--  Example 5-->
  <div class="w-1/3">
    <ActionCard type="blue-bg" title="Under Construction" subtitle="Paperwork and process are still going" no-action>
      <div class="mt-3 flex justify-between items-center">
        <Button class="px-3">See Property</Button>
        <div>
          <span class="bg-red-500 rounded-full text-xs px-2">1</span>
          <span class="text-sm ms-3">Feedbacks</span>
        </div>
      </div>
    </ActionCard>
  </div>
  <!--End Of Example 5-->
</template>
<script setup lang="ts">
import ActionCard from '@/components/ActionCard.vue';
import Button from '@/components/Form/Button.vue';
</script>
<style scoped></style>
