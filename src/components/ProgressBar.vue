<template>
  <div ref="container">
    <!-- Tailwind Safelist: bg-gray-85 -->
    <template v-if="type === 'circular'">
      <div class="relative">
        <svg class="size-full" width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="18" r="16" fill="none" :class="`stroke-current ${color.bg}`" :stroke-width="pad" />
          <g class="origin-center -rotate-90 transform">
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              :class="`stroke-current ${color.fill}`"
              :stroke-width="pad"
              stroke-dasharray="100"
              :stroke-dashoffset="100 - width"
            />
          </g>
        </svg>
        <div v-if="showPercentage" class="absolute top-1/2 start-1/2 transform -translate-y-1/2 -translate-x-1/2">
          <span :class="`text-center font-bold ${textClass}`">{{ percentage }}%</span>
        </div>
      </div>
    </template>
    <template v-else-if="type === 'step'">
      <div class="relative" :style="computeStyle(true)">
        <div class="absolute w-full h-2 top-2.5" :style="computeStyle(false)">
          <div :class="{ [color.bg]: true, 'h-full': true }">
            <div :class="{ [color.fill]: true, 'h-full': true }" :style="{ width: width + '%' }" />
          </div>
        </div>
        <div class="flex justify-between relative z-10">
          <div v-for="(step, i) in steps" :key="i" class="step-items text-center relative">
            <template v-for="(highlight, j) in [canHighlight(i)]" :key="j">
              <span
                class="inline-block w-7 h-7 rounded-full text-center step-item"
                :data-label="step"
                :class="{
                  [`${color.fill} text-white`]: highlight,
                  [`${color.bg} text-${fill}`]: !highlight
                }"
                >{{ i + 1 }}</span
              >
              <div :class="`text-monospace ${textClass}`">
                {{ step }}
              </div>
            </template>
          </div>
        </div>
      </div>
    </template>
    <div v-else class="rounded-xl overflow-hidden py-0 m-0" :class="{ [color.bg]: true }">
      <div
        class="rounded-xl text-[0.5rem] leading-none font-bold pe-1 max-w-full"
        :class="{
          'text-right': width > 2 && width < 100,
          'text-center': width >= 100,
          [textClass]: true,
          [`py-${pad}`]: true,
          [color.fill]: true
        }"
        :style="`width: ${width}%`"
      >
        <template v-if="showPercentage">{{ width }}%</template>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';

const props = withDefaults(
  defineProps<{
    max?: number | string;
    percentage?: number | string;
    value?: number | string;
    showPercentage?: boolean;
    type?: 'line' | 'circular' | 'step';
    steps?: string[];
    textClass?: string;
    pad?: number;
    background?: string;
    fill?: string;
    centered?: boolean;
  }>(),
  {
    type: 'line',
    textClass: 'text-white',
    background: 'gray-85',
    fill: 'primary-500',
    steps: () => ['Please', 'Set', 'Steps'],
    pad: (props) => (props.type === 'line' ? 0.5 : props.type === 'circular' ? 2 : 1)
  }
);

const width = ref<number>(0);
const container = ref<HTMLElement | null>(null);

onMounted(calculatePercentage);
watch(() => props.percentage, calculatePercentage);
watch(() => props.value, calculatePercentage);

const color = computed<{ bg: string; fill: string }>(() => {
  if (props.type === 'circular') {
    return { bg: 'text-' + props.background, fill: 'text-' + props.fill };
  }
  return { bg: 'bg-' + props.background, fill: 'bg-' + props.fill };
});

function calculatePercentage(): void {
  width.value = parseInt((props.percentage ?? '0').toString());
  if (props.max) {
    const max = parseInt((props.max ?? '0').toString());
    const value = parseInt((props.value ?? '0').toString());
    width.value = (value / max) * 100;
  }
}

function canHighlight(index: number): boolean {
  const stepsCount = props.steps.length;
  if (width.value === 0) {
    return false;
  } else if (index === 0) {
    return true;
  } else if (index === stepsCount - 1 && width.value >= 100) {
    return true;
  } else if (stepsCount === 3 && index === 1 && width.value >= 50) {
    return true;
  }
  return width.value >= Math.floor(((index + 1) / stepsCount) * 100) - 10;
}

function computeStyle(isParent: boolean): Record<string, string> {
  const firstLength = props.steps[0].length * 3.5;
  const lastLength = props.steps[props.steps.length - 1].length * 3.5;
  const diff = firstLength - lastLength;

  if (isParent) {
    return diff < 0 ? { marginLeft: `${Math.abs(diff)}px` } : { marginRight: `${Math.abs(diff)}px` };
  }

  return { paddingLeft: `${firstLength}px`, paddingRight: `${lastLength}px` };
}
</script>
