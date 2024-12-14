<template>
  <DashboardLayout>
    <template #append-header>
      <div class="grid grid-cols-1 gap-y-2 pt-3 bg-white">
        <h5 v-if="message === ''" class="font-bold text-xl sm:text-2xl text-primary-800">
          Phase {{ phase }} / Day {{ day }}
        </h5>
        <div class="flex flex-row items-center justify-start gap-x-2 cursor-pointer">
          <FontAwesomeIcon icon="fa-light fa-location-dot" class="text-primary-500" />
          <template v-if="inspection">
            <span class="text-xs sm:text-sm font-normal">{{ inspection.address }}</span>
            <BulletText class="text-xs sm:text-sm">{{ fullFriendlyDate(inspection.date) }}</BulletText>
          </template>
        </div>
      </div>
    </template>

    <template v-if="inspection">
      <div v-for="(trade, i) in inspection.tasks" :key="i">
        <div class="grid grid-cols-1 pt-5 pb-3">
          <div class="flex flex-row items-center justify-start gap-2 cursor-pointer">
            <h5 class="font-semibold text-lg text-primary-800">{{ trade.name }}</h5>
          </div>
        </div>
        <div v-for="(space, j) in trade.spaces" :key="j">
          <Separator
            ><b>{{ space.name }}</b></Separator
          >
          <div
            v-for="(task, k) in space.tasks"
            :key="k"
            class="border rounded-lg bg-white flex items-center gap-x-3 p-3 mb-2"
          >
            <NumberedText class="grow" :number="k + 1" :text="task.description" />
            <span v-if="[1, 5, 6, 7, 9, 10].includes(k)" class="flex relative">
              <Button primary @click="taskImages = task" class="py-1.5 px-2" transparent>
                <FontAwesomeIcon icon="fa-regular fa-image" />
                <span class="flex absolute top-0 end-0 size-2 -mt-1 -me-1">
                  <span class="animate-ping absolute inline-flex size-full rounded-full bg-red-400 opacity-75"></span>
                  <span class="relative inline-flex rounded-full size-2 bg-red-500"></span>
                </span>
              </Button>
            </span>
            <Button red is-outline class="text-xs" @click="disapprovedTask = task">Disapprove</Button>
          </div>
        </div>
      </div>
    </template>

    <div class="text-right my-3 sm:my-6">
      <Button primary size="lg" @click="showConfirmModal = true" class="px-10">Approve All</Button>
      <Button primary size="lg" @click="showSummaryModal = true" class="px-10 ms-2">Submit</Button>
    </div>
    <Modal :show="taskImages !== null" title="Task Photos" @on:close="taskImages = null">
      <Gallery :images="images as string[]" />
    </Modal>
    <Modal v-if="disapprovedTask !== null" show @on:close="disapprovedTask = null" title="Disapprove Work">
      <div class="">
        <div class="bg-gray-50 text-base p-3 mt-2 rounded">
          {{ disapprovedTask.description }}
        </div>

        <div class="py-4">
          <label for="comment" class="block text-sm font-medium leading-6 text-gray-900">Feedback Description:</label>
          <div class="mt-2">
            <textarea
              placeholder="Enter feedbacks here"
              rows="4"
              class="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-sm sm:leading-6"
            />
          </div>
        </div>
        <div class="mb-3">
          <div class="flex gap-3 items-center">
            <p>Feedback Photos:</p>
            <Button primary is-outline @click="uploadFeedbackImg = true">Add Photo</Button>
            <Modal :show="uploadFeedbackImg" :is-closable="false">
              <ImageUploader
                @on:close="uploadFeedbackImg = false"
                @on:save="(i) => (uploadedFeedbackImg = i) && (uploadFeedbackImg = false)"
              />
            </Modal>
          </div>
          <div class="rounded-lg bg-gray-50 flex gap-1 p-1 flex-wrap">
            <!-- List uploaded images-->
            <div
              v-for="(img, l) in uploadedFeedbackImg as IImageObject[]"
              :key="l"
              class="w-20 rounded h-14 overflow-hidden border"
            >
              <img :src="img.dataUrl" class="w-full h-full" alt="" />
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <ProgressiveButtons text="Submit Feedback" @on:cancel="disapprovedTask = null" />
      </template>
    </Modal>
    <Modal :show="showConfirmModal" title="Are you sure you want to Approve?" @on:close="showConfirmModal = false">
      <p class="py-6 px-2">Approving completed work is final and cannot be undone</p>
      <template #footer>
        <ProgressiveButtons text="Approve" @on:cancel="showConfirmModal = false" />
      </template>
    </Modal>
    <Modal :show="showSummaryModal" title="Declined Tasks Summary" @on:close="showSummaryModal = false">
      <div>
        <NumberedText v-for="i in 4" :key="i" class="py-3 border-b w-full last:border-b-0" type="failed" :number="i">
          <div>
            <span class="font-semibold"
              >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et</span
            >
            <span class="block">This is the comment i added</span>
          </div>
        </NumberedText>
      </div>

      <template #footer>
        <ProgressiveButtons @on:cancel="showSummaryModal = false" />
      </template>
    </Modal>
  </DashboardLayout>
</template>

<script setup lang="ts">
import Modal from '@/components/Modal.vue';
import Button from '@/components/Form/Button.vue';
import { ref } from 'vue';
import DashboardLayout from '@/views/layouts/DashboardLayout.old.vue';
import BulletText from '@/components/BulletText.vue';
import Gallery from '@/views/dashboard/components/property/Gallery.vue';
import NumberedText from '@/components/NumberedText.vue';
import ProgressiveButtons from '@/components/ProgressiveButtons.vue';
import ImageUploader from '@/components/ImageUploader.vue';
import type { IImageObject } from '@/models/file';
import axios from 'axios';
import { useRoute } from 'vue-router';
import { fullFriendlyDate } from '@/helpers/dateFormat';
import Separator from '@/components/Separator.vue';

const showSummaryModal = ref<boolean>(false);
const showConfirmModal = ref<boolean>(false);
const uploadFeedbackImg = ref<boolean>(false);
const uploadedFeedbackImg = ref<IImageObject[] | File[]>([]);
// @ts-ignore
const disapprovedTask = ref<IRenovationScope | null>(null);
// @ts-ignore
const taskImages = ref<IRenovationScope | null>(null);

const message = '';

const images = [
  'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg',
  'https://www.drywallproscleveland.com/wp-content/uploads/2021/02/Cleveland-Drywall-Pros-Drywall-Repair-2.jpg',
  'https://production-next-images-cdn.thumbtack.com/i/333343728770621458/width/2200.webp',
  'https://danikaplumbing.com/wp-content/uploads/2021/11/blog-featured-img-_0006_professional-plumbing.jpg'
];

const route = useRoute();
const renovationId = route.params.renovation_id;
const phase = route.params.phase;
const day = route.params.day;
const inspection = ref<{
  address: string;
  date: string;
  // @ts-ignore
  tasks: IGroupedRenovationScopes;
} | null>(null);

axios.get(`renovations/${renovationId}/inspections/${phase}/${day}`).then(({ data }) => {
  inspection.value = data;
});
</script>
