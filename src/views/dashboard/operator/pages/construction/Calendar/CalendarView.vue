<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-8 pb-10">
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
        <div @click="onEventClick(event, view, year, month, day)">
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
  </div>
</template>

<script setup lang="ts">
import { ref, type UnwrapNestedRefs } from 'vue';
import Calendar from '@/components/Calendar/Calendar.vue';
import TradeInterface from '@/components/TradeInterface.vue';
import { CalendarEvent, type IView } from '@/components/Calendar/types';
import type { ITaskResponse } from '@/models/calendar';
import type { UserInterface } from '@/models/user';
import type { IRenovation } from '@/models/property';

// Props
const props = withDefaults(
  defineProps<{
    renovation?: IRenovation;
  }>(),
  {
    renovation: () =>
      ({
        renovation_id: 1,
        property_id: 1
        // Add other required properties with dummy values
      }) as IRenovation
  }
);

// Reactive data - Using dates around today for visibility
const today = new Date();
const currentYear = today.getFullYear();
const currentMonth = today.getMonth();
const currentDay = today.getDate();

// Create events around today's date for better visibility
console.log('Calendar Debug - Today:', today.toDateString());
console.log('Calendar Debug - Current Day:', currentDay);
console.log('Calendar Debug - Current Month:', currentMonth);
console.log('Calendar Debug - Current Year:', currentYear);

const events = ref<CalendarEvent<ITaskResponse>[]>([
  new CalendarEvent(
    'Demolition',
    (() => {
      const date = new Date(currentYear, currentMonth, Math.max(1, currentDay - 3));
      date.setHours(1); // align all to the top of calendar
      return date;
    })(), // 3 days ago
    '',
    {
      id: '1',
      label: 'Demolition',
      is_inspection: false,
      calendar_title: {
        id: 1,
        name: 'Demolition',
        trade_id: 1,
        theme: {
          background: '#ef4444',
          color: '#ffffff'
        }
      },
      phase: 1,
      is_concurrent: false,
      scopes: {},
      trade_task_day: 1,
      renovation_task_day: 1,
      start_date: new Date(currentYear, currentMonth, Math.max(1, currentDay - 3)).toISOString().split('T')[0]
    } as ITaskResponse
  ),
  new CalendarEvent(
    'Framing',
    (() => {
      const date = new Date(currentYear, currentMonth, Math.max(1, currentDay - 1));
      date.setHours(1);
      return date;
    })(), // 1 day ago
    '',
    {
      id: '2',
      label: 'Framing',
      is_inspection: false,
      calendar_title: {
        id: 2,
        name: 'Framing',
        trade_id: 2,
        theme: {
          background: '#3b82f6',
          color: '#ffffff'
        }
      },
      phase: 1,
      is_concurrent: false,
      scopes: {},
      trade_task_day: 2,
      renovation_task_day: 6,
      start_date: new Date(currentYear, currentMonth, Math.max(1, currentDay - 1)).toISOString().split('T')[0]
    } as ITaskResponse
  ),
  new CalendarEvent(
    'Electrical Rough-In',
    (() => {
      const date = new Date(currentYear, currentMonth, currentDay);
      date.setHours(1);
      return date;
    })(), // Today
    '',
    {
      id: '3',
      label: 'Electrical Rough-In',
      is_inspection: false,
      calendar_title: {
        id: 3,
        name: 'Electrical',
        trade_id: 3,
        theme: {
          background: '#10b981',
          color: '#ffffff'
        }
      },
      phase: 2,
      is_concurrent: false,
      scopes: {},
      trade_task_day: 1,
      renovation_task_day: 11,
      start_date: new Date(currentYear, currentMonth, currentDay).toISOString().split('T')[0]
    } as ITaskResponse
  ),
  new CalendarEvent(
    'Plumbing Rough-In',
    (() => {
      const date = new Date(currentYear, currentMonth, currentDay + 1);
      date.setHours(1);
      return date;
    })(), // Tomorrow
    '',
    {
      id: '4',
      label: 'Plumbing Rough-In',
      is_inspection: false,
      calendar_title: {
        id: 4,
        name: 'Plumbing',
        trade_id: 4,
        theme: {
          background: '#f59e0b',
          color: '#ffffff'
        }
      },
      phase: 2,
      is_concurrent: true,
      scopes: {},
      trade_task_day: 1,
      renovation_task_day: 12,
      start_date: new Date(currentYear, currentMonth, currentDay + 1).toISOString().split('T')[0]
    } as ITaskResponse
  ),
  new CalendarEvent(
    'Drywall Installation',
    (() => {
      const date = new Date(currentYear, currentMonth, currentDay + 3);
      date.setHours(1);
      return date;
    })(), // 3 days from now
    '',
    {
      id: '5',
      label: 'Drywall Installation',
      is_inspection: false,
      calendar_title: {
        id: 5,
        name: 'Drywall',
        trade_id: 5,
        theme: {
          background: '#8b5cf6',
          color: '#ffffff'
        }
      },
      phase: 3,
      is_concurrent: false,
      scopes: {},
      trade_task_day: 1,
      renovation_task_day: 18,
      start_date: new Date(currentYear, currentMonth, currentDay + 3).toISOString().split('T')[0]
    } as ITaskResponse
  ),
  new CalendarEvent(
    'Flooring Installation',
    (() => {
      const date = new Date(currentYear, currentMonth, currentDay + 7);
      date.setHours(1);
      return date;
    })(), // 1 week from now
    '',
    {
      id: '6',
      label: 'Flooring Installation',
      is_inspection: false,
      calendar_title: {
        id: 6,
        name: 'Flooring',
        trade_id: 6,
        theme: {
          background: '#dc2626',
          color: '#ffffff'
        }
      },
      phase: 4,
      is_concurrent: false,
      scopes: {},
      trade_task_day: 1,
      renovation_task_day: 27,
      start_date: new Date(currentYear, currentMonth, currentDay + 7).toISOString().split('T')[0]
    } as ITaskResponse
  ),
  new CalendarEvent(
    'HVAC Installation',
    (() => {
      const date = new Date(currentYear, currentMonth, currentDay + 10);
      date.setHours(1);
      return date;
    })(), // 10 days from now
    '',
    {
      id: '7',
      label: 'HVAC Installation',
      is_inspection: false,
      calendar_title: {
        id: 7,
        name: 'HVAC',
        trade_id: 7,
        theme: {
          background: '#06b6d4',
          color: '#ffffff'
        }
      },
      phase: 4,
      is_concurrent: false,
      scopes: {},
      trade_task_day: 1,
      renovation_task_day: 32,
      start_date: new Date(currentYear, currentMonth, currentDay + 10).toISOString().split('T')[0]
    } as ITaskResponse
  ),
  new CalendarEvent(
    'Final Inspection',
    (() => {
      const date = new Date(currentYear, currentMonth, currentDay + 14);
      date.setHours(1);
      return date;
    })(), // 2 weeks from now
    '',
    {
      id: '8',
      label: 'Final Inspection',
      is_inspection: true,
      calendar_title: {
        id: 8,
        name: 'Inspection',
        trade_id: 8,
        theme: {
          background: '#84cc16',
          color: '#ffffff'
        }
      },
      phase: 5,
      is_concurrent: false,
      scopes: {},
      trade_task_day: 1,
      renovation_task_day: 39,
      start_date: new Date(currentYear, currentMonth, currentDay + 14).toISOString().split('T')[0]
    } as ITaskResponse
  )
]);

// Debug logging for events
console.log(
  'Calendar Debug - Created events:',
  events.value.map((event) => ({
    label: event.label,
    date: event.date.toDateString(),
    timestamp: event.date.getTime()
  }))
);

const contractors = ref<Record<number, UserInterface>>({
  1: {
    id: 1,
    first_name: 'John',
    last_name: 'Smith',
    email: 'john.smith@example.com',
    phone: '555-0101',
    date_of_birth: '1985-03-15',
    ssn: null,
    rating: 4.8,
    credit_score: 750,
    is_verified: true,
    created_at: '2024-01-01T00:00:00.000Z',
    updated_at: '2024-01-01T00:00:00.000Z'
  },
  2: {
    id: 2,
    first_name: 'Jane',
    last_name: 'Doe',
    email: 'jane.doe@example.com',
    phone: '555-0102',
    date_of_birth: '1988-07-22',
    ssn: null,
    rating: 4.9,
    credit_score: 780,
    is_verified: true,
    created_at: '2024-01-01T00:00:00.000Z',
    updated_at: '2024-01-01T00:00:00.000Z'
  },
  3: {
    id: 3,
    first_name: 'Mike',
    last_name: 'Johnson',
    email: 'mike.johnson@example.com',
    phone: '555-0103',
    date_of_birth: '1980-12-10',
    ssn: null,
    rating: 4.6,
    credit_score: 720,
    is_verified: true,
    created_at: '2024-01-01T00:00:00.000Z',
    updated_at: '2024-01-01T00:00:00.000Z'
  },
  4: {
    id: 4,
    first_name: 'Sarah',
    last_name: 'Wilson',
    email: 'sarah.wilson@example.com',
    phone: '555-0104',
    date_of_birth: '1992-05-08',
    ssn: null,
    rating: 4.7,
    credit_score: 740,
    is_verified: true,
    created_at: '2024-01-01T00:00:00.000Z',
    updated_at: '2024-01-01T00:00:00.000Z'
  },
  7: {
    id: 7,
    first_name: 'Carlos',
    last_name: 'Rodriguez',
    email: 'carlos.rodriguez@example.com',
    phone: '555-0107',
    date_of_birth: '1987-09-14',
    ssn: null,
    rating: 4.8,
    credit_score: 765,
    is_verified: true,
    created_at: '2024-01-01T00:00:00.000Z',
    updated_at: '2024-01-01T00:00:00.000Z'
  },
  8: {
    id: 8,
    first_name: 'Emily',
    last_name: 'Chen',
    email: 'emily.chen@example.com',
    phone: '555-0108',
    date_of_birth: '1991-04-03',
    ssn: null,
    rating: 4.9,
    credit_score: 800,
    is_verified: true,
    created_at: '2024-01-01T00:00:00.000Z',
    updated_at: '2024-01-01T00:00:00.000Z'
  }
  // Contractor 5 and 6 are intentionally missing to show the opacity effect
});

// Reactive renovation data
const renovation = ref<IRenovation>(
  props.renovation || {
    renovation_id: 1,
    property_id: 1,
    bedrooms_count: 3,
    bathrooms_count_full: 2,
    living_area: 1800,
    year_built: 1995,
    close_date: '2024-03-15',
    option_start_date: '2024-01-15',
    option_end_date: '2024-02-15',
    images: ['property-sample.jpg'],
    address_raw: '123 Main St, Springfield, IL 62701',
    status: 'in_progress'
  }
);

// Methods
function onEventClick(
  event: CalendarEvent<ITaskResponse>,
  view: UnwrapNestedRefs<IView>,
  year: number,
  month: number,
  day: number
) {
  console.log('Event clicked:', {
    event: event.label,
    view: view.type,
    date: new Date(year, month - 1, day),
    calendarTitle: event.data.calendar_title.name,
    contractor: contractors.value[event.data.calendar_title.id]?.first_name || 'Unassigned'
  });

  // Handle different view types
  if (view.type === 'd') {
    // Day view - show detailed event information
    alert(
      `${event.label} - ${event.data.calendar_title.name}\nPhase: ${event.data.phase}\nDay: ${event.data.trade_task_day}`
    );
  } else {
    // Month/Week view - navigate to day view or show summary
    alert(`${event.label} on ${new Date(year, month - 1, day).toLocaleDateString()}`);
  }
}
</script>
