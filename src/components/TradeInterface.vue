<template>
  <component
    :is="isCardView ? 'div' : 'span'"
    class="border-s-[4px]"
    :class="{
      'p-1.5 rounded-sm': !isCardView,
      'p-2 flex sm:justify-between items-center flex-wrap rounded-e': isCardView,
      'pointer-events-none disabled': isDisabled && !allowPointerEvent
    }"
    :style="{ ...calendarTitle.theme, borderColor: shadeColor(calendarTitle.theme.background, -30) }"
  >
    <template v-if="isCardView">
      <div class="title order-2 sm:order-none">
        <h4
          class="text-base font-semibold grow sm:min-w-full"
          :class="{ 'opacity-40 ms-0': isDisabled, 'ms-2': !isDisabled }"
        >
          <slot>
            {{ label || name }}
          </slot>
        </h4>
        <div v-if="isDisabled" class="py-1 opacity-50 text-xs sm:text-base">
          No contractor has been assigned to this task yet
        </div>
      </div>
      <div v-if="tasks" class="spaces order-3 sm:order-none">
        <div class="text-xs mb-2 hidden sm:block">Worked on</div>
        <div class="text-black flex-none">
          {{ Array.isArray(tasks) ? tasks.join(', ') : tasks }}
        </div>
      </div>
      <div v-if="contractor" class="order-1 sm:order-none">
        <div class="text-xs mb-1 hidden sm:block mx-2">Contractor</div>
        <Avatar :user="contractor" class="mx-auto" size="md" />
      </div>
    </template>
    <template v-else>
      <slot>
        {{ label || name }}
      </slot>
    </template>
  </component>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import type { UserInterface } from '@/models/user';
import Avatar from '@/components/Avatar.vue';
import { shadeColor } from '@/helpers/graphics';
import type { PartialCalendarTitle } from '@/models/calendar';

const props = withDefaults(
  defineProps<{
    type?: 'card' | 'badge';
    name: string;
    label?: string;
    disabled?: boolean;
    calendarTitle: PartialCalendarTitle;
    contractor?: UserInterface | null;
    tasks?: string | string[];
    allowPointerEvent?: boolean;
    renovationId: number;
  }>(),
  {
    type: 'card'
  }
);

const isDisabled = computed(() => props.disabled || props.contractor === null);
const isCardView = computed(() => props.type === 'card');
</script>
<style scoped lang="scss"></style>
