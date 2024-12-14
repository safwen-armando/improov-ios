<script setup lang="ts">
import Checkbox from '@/components/Form/Checkbox.vue';
import Modal from '@/components/Modal.vue';
import Gallery from '@/views/dashboard/components/property/Gallery.vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { inject, nextTick, ref, shallowRef } from 'vue';
import {
  type CalendarTitleId,
  DateAndPhase,
  type DailyScope,
  type IRoomPictureRequirement
} from '@/models/property.ts';
import type { IScopeOfWork, IScopeOfWorkRoomPicture, SOW, CalendarTitle } from '@/models/calendar.ts';
import axios from 'axios';
import ImageUploader from '@/components/ImageUploader.vue';
import type { IDashboardManager, TAlert } from '@/models/generic.ts';
import { filesToFormData } from '@/models/file.ts';
import InvoiceWizard from '@/views/dashboard/contractor/pages/invoice/InvoiceWizard.vue';
import { e } from '@/models/lang.ts';
import AddressView from '@/components/AddressView.vue';
import { useRoute, useRouter } from 'vue-router';
import Loading from '@/components/Loading.vue';
import Carousel from '@/components/Carousel.vue';

type CalendarDay = {
  dayName: string;
  dayNumber: number;
  dateString: string;
};

const scopes = shallowRef<DailyScope | null>(null);
const manager = inject('dashboard-manager') as IDashboardManager;
const route = useRoute();
const router = useRouter();
const notify = inject('alert') as TAlert;
const renovationId = route.params.renovation_id;
const hasFeedback = ref<boolean>(false);
const showFeedbackGallary = ref<boolean>(false);
const sortedTasks = ref<SOW>({});
const workDays = ref<CalendarDay[]>([]);
const dailyTasks = ref<CalendarTitleId[]>([]);
const calendarTitles = ref<Record<CalendarTitleId, CalendarTitle>>({});
const activeCalendarTitleId = ref<CalendarTitleId | null>(null);
const activeDay = ref<string>('');
// const showAllPictures = ref<boolean>(false);
const showTitleSwitcher = ref<boolean>(false);
const takePicture = ref<{ room: string; pictures: IScopeOfWorkRoomPicture[] } | null>(null);
const datePhase = ref<DateAndPhase | null>(null);
const recapturesQueue = [] as IRoomPictureRequirement[];
// Refresh the invoice when all tasks are completed.
// Also, refresh when a space transitions from completed to uncompleted for the first time.
const invoiceRefresher = ref<number>(0);

manager.setVisibleHeaders([]);

axios
  .get(`renovations/${renovationId}/get-daily-tasks`)
  .then(({ data }: { data: DailyScope }) => {
    scopes.value = data;
    dailyTasks.value = Object.keys(data.tasks).map(Number) as CalendarTitleId[];

    // Contractors may be assigned to multiple calendar titles, and a UI allows switching between them.
    // The "get-daily-tasks" endpoint only returns calendar title IDs, so we need to fetch the corresponding names.
    if (dailyTasks.value.length > 0) {
      // Update `calendarTitleNames` with the fetched calendar title names.
      axios.get('calendar-titles').then(({ data }) => (calendarTitles.value = data));
    }

    //setCalendarTitle(dailyTasks.value[0]); // select the first calendar title by default
    setCalendarTitle(Number(route.params.calendar_title_id));
  })
  .catch(({ status }) => {
    if (status === 404) {
      router.push('/');
    }
  });

function getActiveScopes(): SOW {
  return scopes.value!.tasks[activeCalendarTitleId.value!][activeDay.value];
}

function setCalendarTitle(calendarTitle: CalendarTitleId): void {
  showTitleSwitcher.value = false; // close modal if its open
  activeCalendarTitleId.value = calendarTitle;
  workDays.value = Object.keys(scopes.value!.tasks[calendarTitle]).map((date) => extractDayFromDate(date));
  setActiveDay(workDays.value[0].dateString);
  sortTasks();
}

function setActiveDay(dateString: string) {
  activeDay.value = dateString;
  datePhase.value = new DateAndPhase(dateString);
  sortTasks();
}

function extractDayFromDate(dateString: string): CalendarDay {
  // Parse the date string explicitly without timezone conversion
  // By default date string will be in format, {date}:{phase}:{day} by doing a .shift(), we are taking the {date}
  // for the ":" slice.
  const [year, month, day] = dateString.split(':').shift()!.split('-').map(Number);
  const date = new Date(year, month - 1, day); // Month is zero-based in JavaScript
  const dayName = date.toLocaleString('en-US', { weekday: 'short' }); // Abbreviated day name (e.g., "Fri")
  const dayNumber = date.getDate(); // Day of the month (1-31)

  return { dayName, dayNumber, dateString };
}

function sortTasks() {
  const pending: { room: string; tasks: { tasks: IScopeOfWork[]; pictures: IScopeOfWorkRoomPicture[] } }[] = [];
  const done: { room: string; tasks: { tasks: IScopeOfWork[]; pictures: IScopeOfWorkRoomPicture[] } }[] = [];

  for (const [room, tasks] of Object.entries(getActiveScopes())) {
    const roomIsCompleted = tasks.tasks.every(isTaskCompleted);
    if (!roomIsCompleted) {
      // Move completed task to the bottom.
      tasks.tasks.sort((a, b) => {
        const orderA = getTaskOrder(a);
        const orderB = getTaskOrder(b);

        if (orderA !== orderB) {
          return orderA - orderB;
        } else {
          return a.id - b.id;
        }
      });
    }

    // Move completed rooms to the bottom.
    (roomIsCompleted ? done : pending).push({ room, tasks });
  }

  sortedTasks.value = {};
  [...pending, ...done].forEach(({ room, tasks }) => (sortedTasks.value[room] = tasks));
}

/*function advance() {
  activeDay.value = Math.min(activeDay.value + 1, days.length - 1);
  sortTasks();
}*/

function completeTask(task: IScopeOfWork, room: string): void {
  if (task.identifier === null) {
    const payload = {
      calendar_title_id: activeCalendarTitleId.value,
      task_id: task.id,
      room
    };

    axios.post(`renovations/${renovationId}/tasks`, payload).then(({ data }) => {
      task.identifier = data.id;
      task.status = data.status;

      const roomTasks = getActiveScopes()[room];
      if (roomTasks.tasks.every(isTaskCompleted)) {
        takePicture.value = { room, pictures: roomTasks.pictures };
      }

      nextTick().then(sortTasks);
    });

    return;
  }

  axios.delete(`renovations/${renovationId}/tasks/${task.identifier}`).then(() => {
    task.identifier = null;
    task.status = null;
    invoiceRefresher.value = 1;
    sortTasks();
  });
}

function savePictures(pictures: File[]): void {
  const room = takePicture.value!.room;
  const formData = filesToFormData(pictures, 'pictures');
  formData.append('calendar_title_id', String(activeCalendarTitleId.value));
  formData.append('room', room);
  formData.append('trade_task_day', String(datePhase.value!.trade_task_day));

  axios.postForm(`renovations/${renovationId}/tasks-pictures`, formData).then(({ data }) => {
    getActiveScopes()[room].pictures.push(...data);
    notify(e('picture-sent-for-review'), 'success', 300);
    takePicture.value = null;
    triggerNextCapture();

    // Refresh invoice component if all task a completed.
    // this will force the invoice component to query the server a find possible invoicables.
    invoiceRefresher.value += 1;
  });
}

function getTaskOrder(task: IScopeOfWork): number {
  if (task.identifier === null) {
    return 0;
  } else if (task.status === 'declined') {
    return 1;
  } else if (isTaskCompleted(task)) {
    return 2;
  } else {
    return 3;
  }
}

/**
 * Triggers the next picture capture process for any remaining items in the recaptures queue.
 *
 * This function iterates through a queue of picture requirements (`recapturesQueue`),
 * opening a modal to take a picture for each room until all requirements are satisfied.
 *
 * @return {boolean} Returns `true` if a picture capture modal is triggered; otherwise, `false`.
 */
function triggerNextCapture(): boolean {
  // If there are no remaining items in the recapture queue, return `false` to indicate no further action.
  if (recapturesQueue.length === 0) {
    return false;
  }

  // Retrieve and remove the last requirement from the recaptures queue.
  const requirement = recapturesQueue.pop() as IRoomPictureRequirement;

  // Encode the task key using the provided `DateAndPhase` utility.
  const taskKey = DateAndPhase.encode(requirement.renovation_date, requirement.trade_task_day, requirement.phase);

  // Locate the pictures associated with the specific task, calendar title, and room.
  const pictures = scopes.value!.tasks[requirement.calendar_title_id][taskKey][requirement.room].pictures;

  // Set `takePicture.value` to open the modal with the room, calendar title ID, and associated pictures.
  // When this value is non-null, a modal is triggered.
  takePicture.value = { room: requirement.room, pictures };

  // Return `true` to indicate that the modal was successfully triggered.
  return true;
}

/**
 * Sets up spaces that require pictures to be taken and initiates the capture process.
 *
 * This function populates the `recapturesQueue` with a list of picture requirements
 * and immediately triggers the capture process for the first item in the queue.
 *
 * @param {IRoomPictureRequirement[]} requiredPictures An array of picture requirements to process.
 */
function recaptures(requiredPictures: IRoomPictureRequirement[]): void {
  // Add all provided picture requirements to the `recapturesQueue`.
  recapturesQueue.push(...requiredPictures);

  // Immediately trigger the next picture capture in the queue.
  triggerNextCapture();
}

function isTaskCompleted(task: IScopeOfWork): boolean {
  return task.identifier !== null;
}

const feedbackImages = ref<string[]>([
  'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://thesethreerooms.com/wp-content/uploads/2021/07/2-GALLEY-Burlanes.-Galley-style-kitchen-6-1080x720.jpg',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV0l_BeNbltPLAD7kE6nDYpo2dsMtKZIYwnQ&s',
  'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://thesethreerooms.com/wp-content/uploads/2021/07/2-GALLEY-Burlanes.-Galley-style-kitchen-6-1080x720.jpg',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV0l_BeNbltPLAD7kE6nDYpo2dsMtKZIYwnQ&s'
]);
</script>
<template>
  <Loading v-if="scopes === null" />
  <div v-else class="relative">
    <Transition name="slide-left">
      <div :key="activeCalendarTitleId!">
        <div class="task-container">
          <AddressView
            id="address-view"
            :address="scopes.address_raw"
            class="text-sm w-fit mx-auto sm:hidden bg-primary-300 rounded-full text-white px-2 mt-2"
          />

          <Transition name="slide-left">
            <div :key="activeDay" class="flex-1 flex flex-col overflow-y-auto rounded-lg mb-20">
              <div class="body overflow-y-auto p-1.5">
                <TransitionGroup name="list" tag="ul">
                  <li v-for="(tasks, room) in sortedTasks" :key="room" class="mt-10 first:mt-0">
                    <div class="text-xl font-bold flex justify-between items-center">
                      <span>{{ room }}</span>
                      <template v-for="(completed, b) in [tasks.tasks.every(isTaskCompleted)]" :key="b">
                        <button
                          class="bg-gray-100 px-2 rounded relative"
                          @click="takePicture = { room, pictures: tasks.pictures }"
                        >
                          <FontAwesomeIcon
                            icon="fa-light fa-camera"
                            class="flex-shrink-0 size-4 text-gray-500"
                            :class="{
                              'text-primary-500': tasks.pictures.length > 0,
                              '!text-red-500': completed && tasks.pictures.length < 4
                            }"
                          />
                          <span
                            v-if="completed && tasks.pictures.length < 4"
                            class="flex absolute top-0 right-0 size-2 mt-1 me-1"
                          >
                            <span
                              class="animate-ping absolute inline-flex size-full rounded-full bg-red-400 opacity-75 dark:bg-red-600"
                            ></span>
                            <span class="relative inline-flex rounded-full size-2 bg-red-500"></span>
                          </span>
                        </button>
                      </template>
                    </div>
                    <div class="tasks mt-2 sm:ps-2">
                      <TransitionGroup name="list" tag="ul">
                        <li
                          v-for="task in tasks.tasks"
                          :key="task.description"
                          class="bg-white rounded mb-2 overflow-hidden shadow-sm"
                        >
                          <Checkbox
                            :label="task.description"
                            :indeterminate="task.status === 'declined'"
                            :theme="
                              task.status === 'declined' ? 'danger' : task.status === 'pending' ? 'warning' : 'primary'
                            "
                            class="listable px-1 py-2 text-xl items-center !min-h-14"
                            :value="`${room}-${task.id}`"
                            @on:change="() => completeTask(task, room)"
                            :checked="isTaskCompleted(task)"
                            mute-checked
                          />
                        </li>
                      </TransitionGroup>
                    </div>
                  </li>
                </TransitionGroup>
                <!-- Feedback section -->
                <div v-if="hasFeedback" class="!space-y-4">
                  <div class="space-y-2">
                    <h4 class="text-neutral-500 text-sm font-normal leading-tight">Feedback Description:</h4>
                    <p class="text-zinc-950 text-sm font-normal leading-tight">
                      Norem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum,
                      ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per
                      inceptos himenaeos.
                    </p>
                  </div>

                  <hr />

                  <div class="space-y-2 pb-4">
                    <h4 class="text-neutral-500 text-sm font-normal leading-tight">Feedback Photos:</h4>
                    <div class="flex justify-start items-center flex-wrap w-full gap-4">
                      <div
                        v-for="(img, i) in feedbackImages"
                        @click="showFeedbackGallary = true"
                        :key="i"
                        class="flex-1 min-w-[30%] min-h-[120px] cursor-pointer"
                      >
                        <img
                          :src="img"
                          alt="placeholder"
                          class="object-contain w-full h-full rounded-lg overflow-hidden"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </Transition>

    <div class="fixed bottom-12 w-full left-0 bg-white p-2 border-t shadow-t min-h-20">
      <Transition name="slide-left">
        <div :key="activeCalendarTitleId!">
          <div class="flex justify-between items-center">
            <div>
              <div class="text-xs mb-0.5 flex justify-between">
                <span class="text-gray-400">{{ e('showing-task-for') }}</span>
              </div>
              <Carousel :models="workDays" key="dayNumber" :max-visible="5">
                <template #default="{ model, selected }">
                  <button
                    class="border flex flex-col w-12 shadow-sm py-1 rounded-lg text-xs"
                    :class="{ '!bg-primary-300 text-white border-primary-300': selected }"
                    @click="setActiveDay((model as CalendarDay).dateString)"
                  >
                    <span>{{ (model as CalendarDay).dayName }}</span>
                    <span class="font-bold">{{ (model as CalendarDay).dayNumber }}</span>
                  </button>
                </template>
              </Carousel>
            </div>
            <AddressView :address="scopes.address_raw" class="text-sm max-sm:hidden" />
            <!-- Allow calendar title selection if contractor has more than one.-->
            <div v-if="false">
              <div class="text-xs mb-0.5 text-gray-400 text-center">{{ e('active-trade') }}</div>
              <div class="col-span-3 text-right">
                <button
                  @click="showTitleSwitcher = true"
                  class="border rounded-full text-xs sm:text-sm px-3 py-2 mt-1 inline-flex items-center"
                >
                  <span class="font-semibold me-2">{{ calendarTitles[activeCalendarTitleId!]?.name }}</span>
                  <FontAwesomeIcon icon="fa-solid fa-caret-down" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>

    <Modal v-if="showTitleSwitcher" show title="Switch Trade" @on:close="showTitleSwitcher = false">
      <button
        v-for="calendarTitleId in dailyTasks"
        class="block p-3 border w-full rounded-full mb-2"
        :class="{ 'bg-primary-300 text-white border-primary-300': activeCalendarTitleId === calendarTitleId }"
        @click="setCalendarTitle(calendarTitleId)"
        :key="calendarTitleId"
      >
        {{ calendarTitles[calendarTitleId].name }}
      </button>
      <AddressView :address="scopes.address_raw" class="w-fit mx-auto mt-5 max-sm:text-sm" />
    </Modal>

    <div :key="invoiceRefresher">
      <InvoiceWizard
        :renovation-id="scopes.renovation_id"
        :calendar-title-id="activeCalendarTitleId!"
        @on:picture-collect="recaptures"
      />
    </div>

    <Modal :show="showFeedbackGallary" title="Photo Gallery" @on:close="showFeedbackGallary = false">
      <Gallery :images="feedbackImages" />
    </Modal>
    <Modal
      v-if="takePicture"
      show
      :title="e('picture-space', { space: takePicture.room })"
      @on:close="takePicture = null"
    >
      <ImageUploader @on:close="takePicture = null" :show-close-btn="false" @on:save="(i) => savePictures(i as File[])">
        <template #placeholder>
          <div class="text-center mt-4" v-if="takePicture?.pictures.length === 0">
            <div v-html="e('room-picture-limit', { min: 4, max: 14, space: takePicture!.room })" />
          </div>
        </template>
      </ImageUploader>
      <div v-if="takePicture!.pictures.length > 0" class="bg-gray-100 rounded p-0.5 mb-1">
        <Gallery :images="takePicture!.pictures.map((p) => p.path)" compact stowed />
      </div>
    </Modal>
  </div>
</template>
<style scoped lang="scss">
.slide-left-enter-active,
.slide-left-leave-active {
  transition:
    transform 0.5s ease-out,
    opacity 0.5s ease-out;
  position: absolute;
  width: 100%;
}

.slide-left-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-100%);
}

.slide-left-enter-to,
.slide-left-leave-from {
  opacity: 1;
  transform: translateX(0);
}

.list-move, /* apply transition to moving elements */
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

/* ensure leaving items are taken out of layout flow so that moving
   animations can be calculated correctly. */
.list-leave-active {
  position: absolute;
}
</style>
