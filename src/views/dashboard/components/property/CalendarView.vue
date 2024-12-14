<template>
  <div v-if="events === null" class="text-center">
    <Loading size="lg" />
  </div>
  <div v-else class="w-full relative">
    <Calendar class="text-sm sm:text-base z-0" :events="events as CalendarEvent[]" hide-hours>
      <template
        #event="{
          event,
          view,
          year,
          month,
          day
        }: {
          event: CalendarEvent;
          view: UnwrapNestedRefs<IView>;
          year: number;
          month: number;
          day: number;
        }"
      >
        <div
          v-if="isContractor"
          @click="selectedEvent = event"
          class="bg-primary-500 text-white p-0.5 sm:p-2 text-xxs rounded cursor-pointer"
          :class="{ '!text-base p-2': view.type === 'd' }"
        >
          <FontAwesomeIcon icon="fa-light fa-hammer" />
          {{ event.label }}
        </div>
        <div v-else @click="onEventClick(event, view, year, month, day)">
          <TradeInterface
            class="text-xs block mb-0.5 cursor-pointer"
            :class="{
              'sm:mb-1 h-2 max-sm:!text-transparent sm:h-4 py-0 truncate': view.type === 'm',
              '!mb-1': view.type === 'w',
              '!mb-2': view.type === 'd',
              'break-all sm:break-normal px-0.5 sm:px-1': view.type !== 'd',
              'opacity-20': contractors[event.data.calendar_title.id] === undefined
            }"
            :contractor="contractors[event.data.calendar_title.id] ?? null"
            :type="view.type === 'd' ? 'card' : 'badge'"
            :name="event.label"
            :calendar-title="event.data.calendar_title"
            :renovation-id="renovation.renovation_id as number"
          />
        </div>
      </template>
    </Calendar>
    <Modal :show="clickedDate !== null" @on:close="clickedDate = null" :title="friendlyDate(clickedDate as Date)">
      <div class="mb-2 text-gray-500">Trades works</div>
      <template v-for="(event, i) in events" :key="i">
        <TradeInterface
          v-if="compareDate(clickedDate as Date, event.date)"
          @click="selectedEvent = event"
          class="mb-2"
          :contractor="contractors[event.data.calendar_title.id] ?? null"
          :renovation-id="renovation.renovation_id as number"
          :name="event.label"
          :calendar-title="event.data.calendar_title"
        />
      </template>
    </Modal>

    <Modal :show="selectedEvent !== null" @on:close="selectedEvent = null">
      <TradeScopeOfWork :renovation-id="renovation.renovation_id as number" :event="selectedEvent as CalendarEvent" />
    </Modal>
  </div>
</template>
<script setup lang="ts">
import axios from 'axios';
import { ref, type UnwrapNestedRefs } from 'vue';
import Loading from '@/components/Loading.vue';
import type { IRenovation } from '@/models/property';
import Calendar from '@/components/Calendar/Calendar.vue';
import { CalendarEvent, type IView } from '@/components/Calendar/types';
import type { ITaskResponse } from '@/models/calendar';
import TradeInterface from '@/components/TradeInterface.vue';
import Modal from '@/components/Modal.vue';
import type { UserInterface } from '@/models/user';
import { useAuthStore } from '@/stores/auth';
import type { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import TradeScopeOfWork from '@/views/dashboard/components/property/components/TradeScopeOfWork.vue';
import { friendlyDate } from '@/helpers/dateFormat';

const isContractor = useAuthStore().isContractor;
const props = defineProps<{ renovation: IRenovation }>();
const events = ref<CalendarEvent[] | null>(null);
const clickedDate = ref<Date | null>(null);
const contractors = ref<Record<number, UserInterface>>({});
const selectedEvent = ref<CalendarEvent | null>(null);

if (!isContractor) {
  axios.get(`renovations/${props.renovation.renovation_id}/contractors`).then(({ data }) => {
    contractors.value = data;
  });
}

axios
  .get(`renovations/${props.renovation.renovation_id}/calendar`)
  .then(({ data }: { data: Record<string, ITaskResponse> }) => {
    events.value = Object.values(data).map((d) => {
      const date = new Date(d.start_date);
      date.setHours(1); // align all to the top of calendar
      return new CalendarEvent(d.label, date, '', d);
    });
  });

function onEventClick(event: CalendarEvent, view: UnwrapNestedRefs<IView>, year: number, month: number, day: number) {
  if (view.type !== 'd') {
    clickedDate.value = new Date(year, month - 1, day);
  } else {
    selectedEvent.value = event;
  }
}
function compareDate(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}
</script>
<style scoped>
:deep(.calendar) {
  @apply border-t;
}
:deep(.calendar .active-day) {
  @apply bg-primary-500 text-white rounded-full inline-block h-5 w-5 text-xs pt-0.5;
}
</style>
