<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-5 max-w-4xl pb-10">
    <div class="flex items-start justify-between py-4">
      <div>
        <h1 class="text-xl sm:text-2xl font-bold text-base-700">Operator Feedback</h1>
        <p class="text-sm text-base-300 mt-1">Review and respond</p>
      </div>
      <Button @click="showHistory = true" is-outline class="text-sm md:p-3">
        <FontAwesomeIcon icon="fa-solid fa-history" class="size-4 mr-1" />
        <span class="hidden sm:inline">Feedback</span>
        History
      </Button>
    </div>

    <div class="space-y-4">
      <div
        v-for="feedback in feedbacks"
        :key="feedback.id"
        class="bg-white rounded-lg shadow-sm border border-gray-200"
      >
        <Accordion :title="feedback.title" :default-open="true" elevated size="sm">
          <template #title>
            <div class="flex items-center gap-3 py-2">
              <div class="flex-1 min-w-0">
                <h3 class="font-semibold text-base-700 text-sm sm:text-base truncate">{{ feedback.title }}</h3>
                <p class="text-xs text-base-300">{{ feedback.date }}</p>
              </div>
              <div class="flex items-center gap-2 flex-shrink-0">
                <span
                  :class="[
                    'px-2 py-1 rounded-full text-xs font-medium',
                    feedback.status === 'pending'
                      ? 'bg-orange-100 text-orange-600'
                      : feedback.status === 'resolved'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-red-100 text-red-600'
                  ]"
                >
                  {{ feedback.status }}
                </span>
              </div>
            </div>
          </template>

          <template #content>
            <div class="space-y-4 py-2">
              <div class="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <div class="flex items-center gap-2 mb-3">
                  <div class="w-5 h-5 rounded-full bg-secondary-500 flex items-center justify-center">
                    <span class="text-white text-xs font-medium">O</span>
                  </div>
                  <h4 class="font-medium text-base-700 text-sm">Operator Feedback</h4>
                </div>
                <p class="text-base-300 text-xs leading-relaxed mb-3">{{ feedback.description }}</p>

                <div v-if="feedback.photos.length > 0" class="space-y-2">
                  <h5 class="font-medium text-base-700 text-xs flex items-center gap-1">
                    <FontAwesomeIcon icon="fa-solid fa-images" class="text-gray-400" />
                    Feedback Photos
                  </h5>
                  <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <div
                      v-for="(photo, index) in feedback.photos"
                      :key="index"
                      class="aspect-square rounded-lg overflow-hidden cursor-pointer border border-gray-200 hover:border-primary-300 transition-colors group relative"
                      @click="openPhotoModal(photo)"
                    >
                      <img
                        :src="photo"
                        alt="Feedback photo"
                        class="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div
                        class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center"
                      >
                        <FontAwesomeIcon
                          icon="fa-solid fa-expand"
                          class="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="feedback.items.length > 0" class="space-y-3">
                <h4 class="font-medium text-base-700 text-sm flex items-center gap-1">
                  <FontAwesomeIcon icon="fa-solid fa-exclamation-triangle" class="text-red-500" />
                  Items Requiring Attention
                </h4>
                <div class="space-y-2">
                  <div
                    v-for="item in feedback.items"
                    :key="item.id"
                    class="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <div
                      class="flex-shrink-0 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-medium"
                    >
                      {{ item.number }}
                    </div>
                    <div class="flex-1">
                      <p class="text-xs text-base-700 leading-relaxed">{{ item.description }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="border-t pt-4">
                <div class="flex items-center gap-2 mb-3">
                  <div class="w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center">
                    <span class="text-white text-xs font-medium">C</span>
                  </div>
                  <h4 class="font-medium text-base-700 text-sm">Your Response</h4>
                </div>
                <div class="space-y-3">
                  <div>
                    <label class="block text-xs font-medium text-base-700 mb-2 flex items-center gap-1">
                      <FontAwesomeIcon icon="fa-solid fa-comment" class="text-gray-400" />
                      Response Description
                    </label>
                    <textarea
                      v-model="feedback.response"
                      rows="3"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs resize-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Describe how you've addressed the feedback..."
                    ></textarea>
                  </div>

                  <div>
                    <label class="block text-xs font-medium text-base-700 mb-2 flex items-center gap-1">
                      <FontAwesomeIcon icon="fa-solid fa-camera" class="text-gray-400" />
                      Response Photos
                    </label>
                    <FileUploader
                      class="w-full max-w-xs flex items-center justify-center border border-primary-200 h-20 rounded-xl hover:border-primary-300 transition-colors"
                      :minimal="true"
                      placeholder="Add Photos"
                      accept="image/*"
                      :multiple="true"
                      @changed="handleResponsePhotosUploaded(feedback.id, $event)"
                    />
                    <div v-if="feedback.responsePhotos.length > 0" class="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                      <div
                        v-for="(photo, index) in feedback.responsePhotos"
                        :key="index"
                        class="aspect-square rounded-lg overflow-hidden relative group border border-gray-200"
                      >
                        <img :src="photo" alt="Response photo" class="w-full h-full object-cover" />
                        <button
                          @click="removeResponsePhoto(feedback.id, index)"
                          class="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <FontAwesomeIcon icon="fa-solid fa-times" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex gap-2 pt-3 border-t">
                <Button @click="submitResponse(feedback.id)" class="flex-1 text-xs" size="md"> Submit Response </Button>
              </div>
            </div>
          </template>
        </Accordion>
      </div>
    </div>

    <FeedbackHistory :show="showHistory" @on:close="showHistory = false" :feedback-history="feedbackHistory" />

    <Modal
      :show="photoModal.show"
      @on:close="photoModal.show = false"
      title="Photo View"
      modal-class="max-w-2xl mx-auto"
    >
      <div class="p-4">
        <img :src="photoModal.photo" alt="Full size photo" class="w-full h-auto rounded-lg" />
      </div>
    </Modal>

    <!-- Completion Status Section -->
    <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mt-6">
      <div class="flex items-center justify-between gap-5">
        <div class="flex-1 max-w-[40%]">
          <p class="text-xs text-base-300 mb-1">Complete the above items to get paid</p>
          <p class="text-lg font-bold text-base-700">$3,540.00</p>
        </div>
        <div class="flex-shrink-0">
          <Button @click="submitAllResponses" class="font-medium text-sm px-4 py-3" :disabled="!hasPendingResponses">
            Submit Invoice
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Button from '@/components/Form/Button.vue';
import Accordion from '@/components/Accordion.vue';
import Modal from '@/components/Modal.vue';
import FileUploader from '@/components/Form/fileUploader/FileUploader.vue';
import FeedbackHistory from './FeedbackHistory.vue';
import type { TempFile } from '@/models/file';
import type { Feedback, FeedbackHistoryItem } from '@/models/feedback';

const feedbacks = ref<Feedback[]>([
  {
    id: '1',
    title: 'Master Bathroom Demolition',
    date: 'Wednesday, March 21, 2024',
    status: 'pending',
    description:
      'Norem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.',
    photos: [
      'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://thesethreerooms.com/wp-content/uploads/2021/07/2-GALLEY-Burlanes.-Galley-style-kitchen-6-1080x720.jpg'
    ],
    items: [
      {
        id: '1',
        number: 4,
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et veli.'
      },
      {
        id: '2',
        number: 7,
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et veli.'
      },
      {
        id: '3',
        number: 10,
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et veli.'
      }
    ],
    response: '',
    responsePhotos: []
  },
  {
    id: '2',
    title: 'Kitchen Cabinet Installation',
    date: 'Tuesday, March 20, 2024',
    status: 'resolved',
    description: 'Kitchen cabinet installation completed successfully. All cabinets are properly aligned and secured.',
    photos: ['https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'],
    items: [],
    response: 'Thank you for the feedback. All cabinets have been properly installed and secured.',
    responsePhotos: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  }
]);

const feedbackHistory = ref<FeedbackHistoryItem[]>([
  {
    id: '1',
    sender: 'operator',
    message: 'Bathroom demolition incomplete. Wall studs still visible and debris not fully cleared.',
    photos: [
      'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    timestamp: '2024-03-21T10:30:00Z',
    status: 'pending'
  },
  {
    id: '2',
    sender: 'contractor',
    message: 'Completed demolition. All studs removed and area cleared for new construction.',
    photos: ['https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'],
    timestamp: '2024-03-21T14:15:00Z',
    status: 'pending'
  },
  {
    id: '3',
    sender: 'operator',
    message: 'Kitchen cabinets need adjustment. Gap between upper and lower cabinets too wide.',
    photos: ['https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'],
    timestamp: '2024-03-20T16:45:00Z',
    status: 'resolved'
  },
  {
    id: '4',
    sender: 'contractor',
    message: 'Cabinet spacing adjusted. Gap now meets specifications.',
    photos: ['https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800'],
    timestamp: '2024-03-20T18:20:00Z',
    status: 'resolved'
  }
]);

const showHistory = ref(false);
const photoModal = ref({
  show: false,
  photo: ''
});

function handleResponsePhotosUploaded(feedbackId: string, files: TempFile[]) {
  const feedback = feedbacks.value.find((f) => f.id === feedbackId);
  if (feedback) {
    feedback.responsePhotos.push(...files.map((f) => f.path));
  }
}

function removeResponsePhoto(feedbackId: string, photoIndex: number) {
  const feedback = feedbacks.value.find((f) => f.id === feedbackId);
  if (feedback) {
    feedback.responsePhotos.splice(photoIndex, 1);
  }
}

function openPhotoModal(photo: string) {
  photoModal.value.photo = photo;
  photoModal.value.show = true;
}

function submitResponse(feedbackId: string) {
  const feedback = feedbacks.value.find((f) => f.id === feedbackId);
  if (feedback && feedback.response.trim()) {
    feedbackHistory.value.push({
      id: Date.now().toString(),
      sender: 'contractor',
      message: feedback.response,
      photos: feedback.responsePhotos,
      timestamp: new Date().toISOString(),
      status: 'pending'
    });

    feedback.response = '';
    feedback.responsePhotos = [];
  }
}

function hasPendingResponses(): boolean {
  return feedbacks.value.some((feedback) => feedback.status === 'pending');
}

function submitAllResponses() {
  // Submit all pending feedback responses
  feedbacks.value.forEach((feedback) => {
    if (feedback.status === 'pending' && feedback.response.trim()) {
      submitResponse(feedback.id);
    }
  });
}

onMounted(() => {
  console.log('Feedback component mounted');
});
</script>
