<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-4 pb-10">
    <!-- Invoice Content Card -->
    <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-5 max-w-4xl mx-auto">
      <!-- Header Section with Billed To and Pay Information -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <!-- Billed To Section -->
        <div>
          <h2 class="text-sm font-medium text-gray-500 mb-2">Billed To:</h2>
          <div class="flex items-start space-x-3">
            <div
              class="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
            >
              {{ invoice?.billedTo.initial }}
            </div>
            <div>
              <p class="font-medium text-gray-900 text-sm">{{ invoice?.billedTo.company }}</p>
              <p class="text-gray-500 text-xs">{{ invoice?.billedTo.address }}</p>
              <p class="text-gray-500 text-xs">{{ invoice?.billedTo.location }}</p>
            </div>
          </div>
        </div>

        <!-- Pay Information Section -->
        <div>
          <h2 class="text-sm font-medium text-gray-500 mb-2">Pay Information:</h2>
          <div class="space-y-1">
            <p class="text-gray-900 font-medium text-xs">{{ invoice?.payInformation.bank }}</p>
            <p class="text-gray-900 font-medium text-xs">{{ invoice?.payInformation.name }}</p>
            <p class="text-gray-900 font-medium text-xs">{{ invoice?.payInformation.number }}</p>
          </div>
        </div>
      </div>

      <!-- Items Section -->
      <div class="my-6">
        <h2 class="text-sm font-medium text-gray-500 mb-4">Items</h2>
        <div class="space-y-3">
          <Accordion
            v-for="item in invoice?.items"
            :key="item.id"
            :default-open="item.id === '1'"
            variant="filled"
            size="sm"
            :content-padding="false"
          >
            <template #title>
              <div class="flex items-center justify-between w-full">
                <span class="text-sm font-medium text-gray-900">{{ item.title }}</span>
              </div>
            </template>

            <template #content>
              <div class="p-4 space-y-5">
                <!-- Tasks -->
                <div class="space-y-3">
                  <div v-for="task in item.tasks" :key="task.id" class="flex items-start space-x-3">
                    <Checkbox
                      :id="`task-${task.id}`"
                      :model-value="task.completed"
                      @update:model-value="updateTaskStatus(item.id, task.id, Boolean($event))"
                      :value="task.id"
                      :theme="task.hasIssue ? 'danger' : 'primary'"
                    />
                    <label :for="`task-${task.id}`" class="text-xs text-gray-600 leading-relaxed cursor-pointer">
                      {{ task.description }}
                    </label>
                  </div>
                </div>

                <!-- Feedback Section -->
                <div class="border-t pt-4 space-y-4">
                  <!-- Feedback Description -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Feedback Description:</label>
                    <textarea
                      v-model="item.feedbackText"
                      rows="3"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Enter feedbacks here"
                    ></textarea>
                  </div>

                  <!-- Feedback Photos -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Feedback Photos:</label>

                    <!-- File Uploader -->
                    <div class="mb-2">
                      <FileUploader
                        :minimal="true"
                        placeholder="Add Photo"
                        accept="image/*"
                        :multiple="true"
                        @changed="handlePhotosUploaded(item.id, $event)"
                      />
                    </div>

                    <!-- Uploaded Photos Display -->
                    <div v-if="item.photos.length > 0" class="flex flex-wrap gap-3">
                      <div
                        v-for="photo in item.photos"
                        :key="photo.id"
                        class="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100"
                      >
                        <img :src="photo.url" :alt="`Photo ${photo.id}`" class="w-full h-full object-cover" />
                        <button
                          @click="removePhoto(item.id, photo.id)"
                          class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <hr class="border-gray-200" />
                <div class="text-right w-full flex flex-col text-sm gap-1">
                  <p class="text-gray-500 text-xs">Unit Price</p>
                  <p class="font-medium text-gray-900 text-sm">${{ item.unitPrice }}</p>
                </div>
              </div>
            </template>
          </Accordion>
        </div>
      </div>

      <!-- Total Section -->
      <div class="border-t pt-4">
        <div class="flex justify-between items-center">
          <span class="text-base font-semibold text-gray-900">TOTAL</span>
          <span class="text-base font-bold text-gray-900">${{ totalAmount }}</span>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex space-x-3 max-w-4xl mx-auto">
      <Button @click="approveInvoice" size="md" class="text-sm px-6 flex-1" primary> Approve </Button>
      <Button
        @click="denyInvoice"
        size="md"
        class="text-sm px-6 flex-1 bg-white border-red-500 text-red-500 hover:bg-red-50"
        is-outline
      >
        Deny
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import Button from '@/components/Form/Button.vue';
import Accordion from '@/components/Accordion.vue';
import Checkbox from '@/components/Form/Checkbox.vue';
import FileUploader from '@/components/Form/fileUploader/FileUploader.vue';
import type { TempFile } from '@/models/file';

const router = useRouter();
const route = useRoute();

interface Photo {
  id: string;
  url: string;
  name?: string;
}

interface Task {
  id: string;
  description: string;
  completed: boolean;
  hasIssue: boolean;
}

interface Item {
  id: string;
  title: string;
  unitPrice: string;
  tasks: Task[];
  feedbackText: string;
  photos: Photo[];
}

interface Invoice {
  id: string;
  billedTo: {
    company: string;
    initial: string;
    address: string;
    location: string;
  };
  payInformation: {
    bank: string;
    name: string;
    number: string;
  };
  items: Item[];
}

const invoice = ref<Invoice | null>(null);

// Computed total amount
const totalAmount = computed(() => {
  if (!invoice.value) return '0.00';
  const total = invoice.value.items.reduce((sum, item) => {
    return sum + parseFloat(item.unitPrice.replace(',', ''));
  }, 0);
  return total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
});

// Minimal mock data - mostly unchecked
const invoiceData: Record<string, Invoice> = {
  '1': {
    id: '1',
    billedTo: {
      company: 'SK Company',
      initial: 'SK',
      address: '1234 Address Street B, San',
      location: 'Antonio, TX 79332'
    },
    payInformation: {
      bank: 'Dummy Bank',
      name: 'John Doe',
      number: '1234567890'
    },
    items: [
      {
        id: '1',
        title: '#01 Master Bathroom',
        unitPrice: '1,050.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '1',
            description:
              'Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.',
            completed: false,
            hasIssue: false
          },
          {
            id: '2',
            description:
              'Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.',
            completed: false,
            hasIssue: false
          }
        ]
      },
      {
        id: '2',
        title: '#2 Master Bedroom',
        unitPrice: '1,050.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '3',
            description:
              'Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.',
            completed: false,
            hasIssue: false
          }
        ]
      },
      {
        id: '3',
        title: '#3 Bedroom 1',
        unitPrice: '1,050.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '4',
            description:
              'Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.',
            completed: false,
            hasIssue: false
          }
        ]
      },
      {
        id: '4',
        title: '#4 Kitchen',
        unitPrice: '1,050.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '5',
            description:
              'Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.',
            completed: false,
            hasIssue: false
          }
        ]
      }
    ]
  }
};

const updateTaskStatus = (itemId: string, taskId: string, completed: boolean) => {
  if (invoice.value) {
    const item = invoice.value.items.find((i) => i.id === itemId);
    if (item) {
      const task = item.tasks.find((t) => t.id === taskId);
      if (task) {
        task.completed = completed;
        if (completed) {
          task.hasIssue = false;
        }
      }
    }
  }
};

const handlePhotosUploaded = (itemId: string, files: TempFile[]) => {
  const item = invoice.value?.items.find((i) => i.id === itemId);
  if (item && files.length > 0) {
    files.forEach((file) => {
      const newPhoto: Photo = {
        id: Date.now().toString() + Math.random(),
        url: file.path || '/invoice.png', // Use file path or fallback
        name: file.name
      };
      item.photos.push(newPhoto);
    });
  }
};

const removePhoto = (itemId: string, photoId: string) => {
  const item = invoice.value?.items.find((i) => i.id === itemId);
  if (item) {
    const photoIndex = item.photos.findIndex((p) => p.id === photoId);
    if (photoIndex > -1) {
      item.photos.splice(photoIndex, 1);
    }
  }
};

const approveInvoice = () => {
  console.log('Invoice approved');
  router.back();
};

const denyInvoice = () => {
  console.log('Invoice denied');
  router.back();
};

onMounted(() => {
  const invoiceId = route.params.invoiceId as string;
  invoice.value = invoiceData[invoiceId] || null;

  if (!invoice.value) {
    router.back();
  }
});
</script>
