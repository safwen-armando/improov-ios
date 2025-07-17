<template>
  <Modal :show="show" @on:close="$emit('on:close')" title="Feedback Details" modal-class="max-w-4xl mx-auto">
    <div class="p-4 space-y-4">
      <div class="space-y-3">
        <div class="flex items-center gap-3">
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium"
            :class="feedback?.sender === 'contractor' ? 'bg-primary-500' : 'bg-secondary-500'"
          >
            {{ feedback?.sender === 'contractor' ? 'C' : 'O' }}
          </div>
          <div>
            <h3 class="font-semibold text-base-700 text-sm">
              {{ feedback?.sender === 'contractor' ? 'Contractor' : 'Operator' }}
            </h3>
            <p class="text-xs text-base-300">{{ formatTime(feedback?.timestamp || '') }}</p>
          </div>
        </div>

        <div v-if="feedback?.message" class="bg-gray-50 rounded-lg p-3">
          <h4 class="font-medium text-base-700 mb-2 text-sm">Description</h4>
          <p class="text-base-300 text-xs leading-relaxed">{{ feedback?.message }}</p>
        </div>

        <div v-if="feedback?.photos && feedback.photos.length > 0" class="space-y-3">
          <h4 class="font-medium text-base-700 text-sm">Photos</h4>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div
              v-for="(photo, index) in feedback.photos"
              :key="index"
              class="aspect-square rounded-lg overflow-hidden cursor-pointer border border-gray-200"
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

        <div class="flex items-center gap-2">
          <span class="text-xs text-base-300">Status:</span>
          <span
            :class="[
              'px-2 py-1 rounded-full text-xs font-medium',
              feedback?.status === 'pending'
                ? 'bg-orange-100 text-orange-600'
                : feedback?.status === 'resolved'
                  ? 'bg-green-100 text-green-600'
                  : 'bg-red-100 text-red-600'
            ]"
          >
            {{ feedback?.status }}
          </span>
        </div>
      </div>
    </div>

    <Modal
      :show="photoModal.show"
      @on:close="photoModal.show = false"
      title="Photo View"
      modal-class="max-w-3xl mx-auto"
    >
      <div class="p-4">
        <img :src="photoModal.photo" alt="Full size photo" class="w-full h-auto rounded-lg" />
      </div>
    </Modal>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Modal from '@/components/Modal.vue';
import type { FeedbackHistoryItem } from '@/models/feedback';

defineProps<{
  show: boolean;
  feedback: FeedbackHistoryItem | null;
}>();

defineEmits<{
  (e: 'on:close'): void;
}>();

const photoModal = ref({
  show: false,
  photo: ''
});

function formatTime(timestamp: string): string {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function openPhotoModal(photo: string) {
  photoModal.value.photo = photo;
  photoModal.value.show = true;
}
</script>
