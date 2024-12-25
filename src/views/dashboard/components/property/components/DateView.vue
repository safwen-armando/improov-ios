<script setup lang="ts">
import type { ContractDates } from "@/models/property.ts";
import { formatDate } from "@/helpers/dateFormat.ts";
import { e } from "@/models/lang.ts";

const props = defineProps<{
  dates: Record<string, ContractDates>;
}>();

const isMultiDays = Object.keys(props.dates).length > 1;
</script>

<template>
  <!--  If dates have more than one keys, we assume its a phased based tasks. e.g. rough-in, finish-out, inspection.-->
  <template v-if="isMultiDays">
    <div
      v-for="({ start_at, end_at }, key) in dates"
      :key="key"
      class="flex justify-between items-center"
    >
      <div class="font-semibold">{{ key }}</div>
      <div v-if="start_at !== end_at" class="font-semibold">
        {{ formatDate(start_at) }} - {{ formatDate(end_at) }}
      </div>
      <div v-else class="font-semibold">{{ formatDate(start_at) }}</div>
    </div>
  </template>
  <!--  Else we just assume its a simple start and end date-->
  <template v-else v-for="(dates, i) in Object.values(dates)" :key="i">
    <div class="flex justify-between items-center">
      <div>{{ e("job-start-date") }}</div>
      <div class="font-semibold">{{ formatDate(dates.start_at) }}</div>
    </div>
    <div class="flex justify-between items-center">
      <div>{{ e("job-end-date") }}</div>
      <div class="font-semibold">{{ formatDate(dates.end_at) }}</div>
    </div>
  </template>
</template>

<style scoped lang="scss"></style>
