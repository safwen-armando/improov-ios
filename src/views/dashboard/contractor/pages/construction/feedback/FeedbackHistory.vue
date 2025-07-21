<template>
  <Modal
    :show="show"
    @on:close="$emit('on:close')"
    title="Feedback History"
    modal-class="w-full max-w-5xl h-screen max-w-none mx-auto rounded-none"
  >
    <div class="p-4 space-y-4 h-full flex flex-col">
      <div class="space-y-3 flex-1 overflow-y-auto">
        <div
          v-for="item in feedbackHistory"
          :key="item.id"
          class="flex gap-3"
          :class="item.sender === 'contractor' ? 'flex-row-reverse' : ''"
        >
          <div
            class="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-medium"
            :class="item.sender === 'contractor' ? 'bg-primary-500' : 'bg-secondary-500'"
          >
            {{ item.sender === 'contractor' ? 'C' : 'O' }}
          </div>

          <div class="flex-1 max-w-sm sm:max-w-lg lg:max-w-xl">
            <div
              class="p-3 rounded-lg border"
              :class="
                item.sender === 'contractor'
                  ? 'bg-primary-50 text-primary-900 border-primary-200'
                  : 'bg-gray-50 text-gray-900 border-gray-200'
              "
            >
              <div v-if="item.message" class="mb-3">
                <p class="text-xs leading-relaxed">{{ item.message }}</p>
              </div>

              <div v-if="item.photos.length > 0" class="space-y-3">
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  <div
                    v-for="(photo, index) in item.photos"
                    :key="index"
                    class="aspect-square rounded-lg overflow-hidden cursor-pointer border border-gray-300 hover:border-primary-300 transition-colors"
                    @click="openPhotoModal(photo)"
                  >
                    <img
                      :src="photo"
                      alt="Feedback photo"
                      class="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                </div>
              </div>

              <div v-if="item.sender === 'operator'" class="mt-3 pt-2 border-t border-gray-200">
                <Button
                  @click="openDetailModal(item)"
                  is-outline
                  size="md"
                  class="w-full text-xs border-gray-300 text-gray-700"
                >
                  <FontAwesomeIcon icon="fa-solid fa-eye" class="mr-1" />
                  View Details
                </Button>
              </div>
            </div>

            <div
              class="mt-2 flex items-center gap-2 text-xs text-gray-500"
              :class="item.sender === 'contractor' ? 'justify-end' : 'justify-start'"
            >
              <span>{{ formatTime(item.timestamp) }}</span>
              <span
                :class="[
                  'px-2 py-0.5 rounded-full text-xs',
                  item.status === 'pending'
                    ? 'bg-orange-100 text-orange-600'
                    : item.status === 'resolved'
                      ? 'bg-green-100 text-green-600'
                      : 'bg-red-100 text-red-600'
                ]"
              >
                {{ item.status }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Modal
      :show="photoModal.show"
      @on:close="photoModal.show = false"
      title="Photo View"
      modal-class="max-w-5xl mx-auto"
    >
      <div class="p-4">
        <img :src="photoModal.photo" alt="Full size photo" class="w-full h-auto rounded-lg" />
      </div>
    </Modal>

    <FeedbackDetailModal
      :show="detailModal.show"
      :feedback="detailModal.feedback"
      @on:close="detailModal.show = false"
    />
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Modal from '@/components/Modal.vue';
import Button from '@/components/Form/Button.vue';
import FeedbackDetailModal from './FeedbackDetailModal.vue';
import type { FeedbackHistoryItem } from '@/models/feedback';

defineProps<{
  show: boolean;
  feedbackHistory: FeedbackHistoryItem[];
}>();

defineEmits<{
  (e: 'on:close'): void;
}>();

const photoModal = ref({
  show: false,
  photo: ''
});

const detailModal = ref({
  show: false,
  feedback: null as FeedbackHistoryItem | null
});

function formatTime(timestamp: string): string {
  const date = new Date(timestamp);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function openPhotoModal(photo: string) {
  photoModal.value.photo = photo;
  photoModal.value.show = true;
}

function openDetailModal(feedback: FeedbackHistoryItem) {
  detailModal.value.feedback = feedback;
  detailModal.value.show = true;
}
</script>
