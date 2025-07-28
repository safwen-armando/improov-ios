<template>
  <svg
    v-if="type === 'comparable'"
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="38"
    viewBox="0 0 28 38"
    :style="{ verticalAlign: 'middle' }"
  >
    <path
      :fill="selected ? '#047857' : '#10b981'"
      d="M14 0C6.3 0 0 6.3 0 14c0 5.8 2.5 11 7 14.3L14 38l7-9.7C25.5 25 28 19.8 28 14 28 6.3 21.7 0 14 0z"
    />
    <circle cx="14" cy="14" r="8.5" fill="#ffffff" />
    <text
      x="14"
      y="15.5"
      font-family="Arial, sans-serif"
      font-size="12"
      font-weight="700"
      :fill="'#1e293b'"
      text-anchor="middle"
      dominant-baseline="middle"
      style="pointer-events: none"
    >
      {{ index }}
    </text>
  </svg>
  <svg
    v-else-if="type === 'non-comparable'"
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="38"
    viewBox="0 0 28 38"
    :style="{ verticalAlign: 'middle' }"
  >
    <path
      :fill="selected ? '#990013' : '#e30613'"
      d="M14 0C6.3 0 0 6.3 0 14c0 5.8 2.5 11 7 14.3L14 38l7-9.7C25.5 25 28 19.8 28 14 28 6.3 21.7 0 14 0z"
    />
    <circle cx="14" cy="14" r="8.5" fill="#ffffff" />
    <text
      x="14"
      y="15.5"
      font-family="Arial, sans-serif"
      font-size="12"
      font-weight="700"
      :fill="'#000000'"
      text-anchor="middle"
      dominant-baseline="middle"
      style="pointer-events: none"
    >
      {{ index }}
    </text>
  </svg>
</template>

<script setup lang="ts">
defineProps<{
  type: 'comparable' | 'non-comparable';
  index?: number;
  selected?: boolean;
}>();
</script>
