<template>
  <DashboardLayout :show-back-button="false" :show-bg-image="false" body-class="bg-white !h-full">
    <template #append-header>
      <div class="text-primary-800 mt-3 ms-12">Property Dashboard</div>
    </template>
    <div class="my-8">
      <div class="flex gap-x-5">
        <div
          v-for="(tab, i) in tabs"
          @click="activeTabIndex = i"
          :class="{ 'text-black border-b-2 border-b-green-800 pb-1 font-medium': i === activeTabIndex }"
          class="text-lg"
          role="button"
          :key="i"
        >
          {{ tab.label }}
          <span
            v-if="typeof tab.count === 'number' && tab.count > 0"
            class="bg-red-600 text-white text-xs rounded-full px-2 py-0.5"
          >
            {{ tab.count }}
          </span>
        </div>
      </div>
      <div class="my-4 text-black">View scope of work by:</div>
      <div class="inline-block">
        <div class="flex p-0.5 bg-gray-300 rounded-lg">
          <div
            v-for="(viewFilter, i) in viewFilters"
            @click="activeFilterIndex = i"
            :class="{
              'rounded-s-md': i === 0,
              'rounded-e-md': viewFilters.length === i + 1,
              'bg-white text-black': activeFilterIndex === i
            }"
            class="py-1 px-3 text-base"
            role="button"
            :key="i"
          >
            {{ viewFilter.label }}
          </div>
        </div>
      </div>
      <div class="flex flex-wrap gap-4 mt-6">
        <div
          v-for="(child, i) in activeFilter.children"
          @click="activeFilterChildIndex = i"
          :class="{ 'bg-green-800 text-white': activeFilterChildIndex === i }"
          class="border border-green-800 rounded-full text-base px-4 py-1 text-black"
          role="button"
          :key="i"
        >
          {{ child.label }}
        </div>
      </div>
      <div v-if="activeFilterIndex === 1" class="flex gap-x-5 items-center mt-6">
        <div class="text-base text-black">Jump To:</div>
        <div class="relative min-w-[135px]">
          <div
            @click="isShowDayJumpDropdown = !isShowDayJumpDropdown"
            class="flex gap-x-3 bg-gray-100 py-0.5 px-2 rounded-md justify-between items-center"
            role="button"
          >
            <div class="text-base text-gray-500">
              <template v-if="selectedDay !== undefined">{{ selectedDay.label }}</template>
              <template v-else>Select one</template>
            </div>
            <div class="bg-gray-300 h-7 w-7 rounded-full"></div>
          </div>
          <div
            v-if="isShowDayJumpDropdown"
            :class="{ 'overflow-y-scroll h-[220px]': viewFilters[0].children.length > 6 }"
            class="bg-white shadow-md absolute top-full left-0 w-full min-w-[200px]"
          >
            <div
              v-for="(child, i) in viewFilters[0].children"
              @click="jumpToDay(child)"
              class="p-2 border-b text-black"
              role="button"
              :key="i"
            >
              {{ child.label }}
            </div>
          </div>
        </div>
      </div>
      <div class="mt-8 text-black space-y-4">
        <div v-for="i in 3" :key="i">
          <div class="bg-sky-100 p-2 text-lg rounded-lg shadow">Day {{ i }}</div>
          <div v-for="i in 3" :key="i" class="flex py-6 px-3 border-b last:border-none">
            <div class="text-base w-2/5">Demolition</div>
            <div class="w-3/5 space-y-5">
              <div>
                <div class="font-medium">Master Bathroom</div>
                <div class="mt-2">
                  Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.
                </div>
                <div class="mt-2">Lorem ipsum dolor sit amet consectetur.</div>
                <div class="mt-2">Lorem ipsum dolor sit amet consectetur.</div>
              </div>
              <div>
                <div class="font-medium">Bedroom A</div>
                <div class="mt-2">
                  Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.
                </div>
                <div class="mt-2">Lorem ipsum dolor sit amet consectetur.</div>
                <div class="mt-2">Lorem ipsum dolor sit amet consectetur.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import DashboardLayout from '@/views/layouts/DashboardLayout.old.vue';

interface IViewFilterChild {
  label: string;
}

interface IViewFilter {
  label: string;
  children: IViewFilterChild[];
}

const tabs: { label: string; count?: number }[] = [
  { label: 'Overview' },
  { label: 'Scope of work' },
  { label: 'Tasks', count: 1 }
];

const viewFilters: IViewFilter[] = [
  {
    label: 'Day',
    children: [
      { label: 'All' },
      { label: 'Day 1' },
      { label: 'Day 2' },
      { label: 'Day 3' },
      { label: 'Day 4' },
      { label: 'Day 5' },
      { label: 'Day 6' },
      { label: 'Day 7' }
    ]
  },
  {
    label: 'Work Type',
    children: [
      { label: 'All' },
      { label: 'Carpentry' },
      { label: 'Demolition' },
      { label: 'Drywall' },
      { label: 'Electrical' },
      { label: 'Flatwork' },
      { label: 'Flooring' },
      { label: 'HVAC' },
      { label: 'Plumbing' }
    ]
  }
];

const activeTabIndex = ref<number>(1);
const activeFilterIndex = ref<number>(1);
const activeFilterChildIndex = ref<number>(0);
const activeFilter = computed<IViewFilter>(() => viewFilters[activeFilterIndex.value]);
const isShowDayJumpDropdown = ref<boolean>(false);
const selectedDay = ref<IViewFilterChild>();

const jumpToDay = (day: IViewFilterChild): void => {
  selectedDay.value = day;
  isShowDayJumpDropdown.value = false;
};
</script>
