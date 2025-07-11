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
      },
      {
        id: '5',
        title: '#5 Living Room',
        unitPrice: '1,250.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '6',
            description:
              'Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.',
            completed: false,
            hasIssue: false
          },
          {
            id: '7',
            description: 'Lorem ipsum dolor sit amet consectetur. Mauris dignissim cursus vel mauris eget.',
            completed: false,
            hasIssue: false
          }
        ]
      },
      {
        id: '6',
        title: '#6 Dining Room',
        unitPrice: '875.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '8',
            description:
              'Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.',
            completed: false,
            hasIssue: false
          }
        ]
      },
      {
        id: '7',
        title: '#7 Bathroom 2',
        unitPrice: '950.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '9',
            description:
              'Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.',
            completed: false,
            hasIssue: false
          },
          {
            id: '10',
            description: 'Lorem ipsum dolor sit amet consectetur. Pellentesque at nunc non magna cursus.',
            completed: false,
            hasIssue: false
          },
          {
            id: '11',
            description: 'Lorem ipsum dolor sit amet consectetur. Vel turpis cursus magna tempus.',
            completed: false,
            hasIssue: false
          }
        ]
      },
      {
        id: '8',
        title: '#8 Bedroom 2',
        unitPrice: '1,100.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '12',
            description:
              'Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.',
            completed: false,
            hasIssue: false
          }
        ]
      },
      {
        id: '9',
        title: '#9 Laundry Room',
        unitPrice: '650.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '13',
            description:
              'Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.',
            completed: false,
            hasIssue: false
          },
          {
            id: '14',
            description: 'Lorem ipsum dolor sit amet consectetur. Nunc cursus tellus sed consectetur.',
            completed: false,
            hasIssue: false
          }
        ]
      }
    ]
  },
  '2': {
    id: '2',
    billedTo: {
      company: 'ABC Construction',
      initial: 'AB',
      address: '5678 Main Street',
      location: 'Dallas, TX 75201'
    },
    payInformation: {
      bank: 'First National Bank',
      name: 'Jane Smith',
      number: '9876543210'
    },
    items: [
      {
        id: '1',
        title: '#01 Front Yard Landscaping',
        unitPrice: '2,500.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '1',
            description: 'Install new irrigation system throughout front yard area.',
            completed: false,
            hasIssue: false
          },
          {
            id: '2',
            description: 'Plant new trees and shrubs according to landscape design.',
            completed: false,
            hasIssue: false
          }
        ]
      }
    ]
  },
  '3': {
    id: '3',
    billedTo: {
      company: 'Delta Roofing LLC',
      initial: 'DR',
      address: '999 Industrial Blvd',
      location: 'Austin, TX 78701'
    },
    payInformation: {
      bank: 'Capital One Bank',
      name: 'Mike Johnson',
      number: '5555123456'
    },
    items: [
      {
        id: '1',
        title: '#01 Roof Replacement',
        unitPrice: '8,750.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '1',
            description: 'Remove old shingles and inspect roof deck condition.',
            completed: false,
            hasIssue: false
          },
          {
            id: '2',
            description: 'Install new underlayment and weatherproofing.',
            completed: false,
            hasIssue: false
          },
          {
            id: '3',
            description: 'Install new architectural shingles with proper ventilation.',
            completed: false,
            hasIssue: false
          }
        ]
      },
      {
        id: '2',
        title: '#02 Gutter Installation',
        unitPrice: '1,200.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '4',
            description: 'Install seamless gutters around entire perimeter.',
            completed: false,
            hasIssue: false
          }
        ]
      }
    ]
  },
  '4': {
    id: '4',
    billedTo: {
      company: 'Elite Plumbing Services',
      initial: 'EP',
      address: '2468 Oak Avenue',
      location: 'Houston, TX 77002'
    },
    payInformation: {
      bank: 'Wells Fargo Bank',
      name: 'Robert Davis',
      number: '7777888999'
    },
    items: [
      {
        id: '1',
        title: '#01 Bathroom Plumbing',
        unitPrice: '3,200.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '1',
            description: 'Replace all water supply lines to bathroom fixtures.',
            completed: false,
            hasIssue: false
          },
          {
            id: '2',
            description: 'Install new toilet with proper sealing and connections.',
            completed: false,
            hasIssue: false
          },
          {
            id: '3',
            description: 'Connect new vanity sink and faucet assembly.',
            completed: false,
            hasIssue: false
          }
        ]
      },
      {
        id: '2',
        title: '#02 Kitchen Plumbing',
        unitPrice: '1,800.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '4',
            description: 'Install new kitchen sink with garbage disposal connection.',
            completed: false,
            hasIssue: false
          },
          {
            id: '5',
            description: 'Connect dishwasher water lines and drainage.',
            completed: false,
            hasIssue: false
          }
        ]
      }
    ]
  },
  '5': {
    id: '5',
    billedTo: {
      company: 'Precision Electrical Corp',
      initial: 'PE',
      address: '1357 Electric Way',
      location: 'Fort Worth, TX 76101'
    },
    payInformation: {
      bank: 'Chase Bank',
      name: 'Sarah Wilson',
      number: '3333456789'
    },
    items: [
      {
        id: '1',
        title: '#01 Electrical Panel Upgrade',
        unitPrice: '4,500.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '1',
            description: 'Replace old electrical panel with 200 amp service.',
            completed: false,
            hasIssue: false
          },
          {
            id: '2',
            description: 'Update all circuit breakers to current safety standards.',
            completed: false,
            hasIssue: false
          },
          {
            id: '3',
            description: 'Test all circuits and ensure proper grounding.',
            completed: false,
            hasIssue: false
          }
        ]
      }
    ]
  },
  '6': {
    id: '6',
    billedTo: {
      company: 'Premium Flooring Solutions',
      initial: 'PF',
      address: '8642 Carpet Lane',
      location: 'Plano, TX 75023'
    },
    payInformation: {
      bank: 'Bank of America',
      name: 'David Brown',
      number: '1111222333'
    },
    items: [
      {
        id: '1',
        title: '#01 Hardwood Floor Installation',
        unitPrice: '6,800.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '1',
            description: 'Remove existing carpet and prepare subfloor surface.',
            completed: false,
            hasIssue: false
          },
          {
            id: '2',
            description: 'Install moisture barrier and underlayment.',
            completed: false,
            hasIssue: false
          },
          {
            id: '3',
            description: 'Install oak hardwood planks with proper spacing.',
            completed: false,
            hasIssue: false
          },
          {
            id: '4',
            description: 'Sand, stain, and apply protective finish coating.',
            completed: false,
            hasIssue: false
          }
        ]
      },
      {
        id: '2',
        title: '#02 Tile Installation',
        unitPrice: '2,400.00',
        feedbackText: '',
        photos: [],
        tasks: [
          {
            id: '5',
            description: 'Install ceramic tile in bathroom and kitchen areas.',
            completed: false,
            hasIssue: false
          },
          {
            id: '6',
            description: 'Apply grout and seal all tile joints properly.',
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
