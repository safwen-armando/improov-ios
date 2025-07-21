<template>
  <div class="px-2 sm:px-5 max-w-7xl w-full">
    <div class="mb-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-2">
        <FormSelectInput v-model="selectedDate" :options="dateOptions" class="w-full max-w-xs" size="md" />
        <AddressView :address="address" />
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-md border border-gray-100 p-4 sm:p-6 flex flex-col gap-2">
      <div class="flex items-center justify-between mb-2">
        <Button
          class="!p-1.5 text-lg transition-colors duration-200 hover:bg-gray-50"
          transparent
          @click="prevPhase"
          :disabled="currentPhaseIndex === 0"
        >
          <span class="sr-only">Previous Phase</span>
          <font-awesome-icon
            icon="fa-light fa-angle-left"
            :class="{ 'text-gray-400': currentPhaseIndex === 0, 'text-gray-600': currentPhaseIndex > 0 }"
          />
        </Button>

        <div class="flex flex-col items-center">
          <div class="font-semibold text-base sm:text-lg text-center">
            {{ currentPhase.name }}
          </div>
          <Button
            class="text-primary-500 text-sm underline !p-0 !bg-transparent hover:!bg-primary-50 transition-colors duration-200"
            transparent
            @click="showDetails = true"
          >
            See Details
          </Button>
        </div>

        <Button
          class="!p-1.5 text-lg transition-colors duration-200 hover:bg-gray-50"
          transparent
          @click="nextPhase"
          :disabled="currentPhaseIndex === phases.length - 1"
        >
          <span class="sr-only">Next Phase</span>
          <font-awesome-icon
            icon="fa-light fa-angle-right"
            :class="{
              'text-gray-400': currentPhaseIndex === phases.length - 1,
              'text-gray-600': currentPhaseIndex < phases.length - 1
            }"
          />
        </Button>
      </div>

      <hr class="my-2" />

      <div class="overflow-y-auto max-h-[80vh] pr-1 custom-scrollbar">
        <div v-for="room in currentPhase.rooms" :key="room.id" class="mb-8">
          <div class="font-bold text-base mb-2">{{ room.name }}</div>
          <div class="flex flex-col gap-3">
            <FormCheckbox
              v-for="task in room.tasks"
              :key="task.id"
              v-model="checkedItems"
              :value="task.id"
              :label="task.description"
            />
          </div>
        </div>
      </div>

      <div class="flex justify-between items-center border-t pt-3 my-2 text-sm">
        <div>
          <div class="text-gray-500">Invoice Total</div>
          <div class="font-semibold text-black">${{ formatCurrency(currentPhase.invoiceTotal) }}</div>
        </div>
        <div class="text-right">
          <div class="text-gray-500">Remaining Balance</div>
          <div class="font-semibold text-black">${{ formatCurrency(currentPhase.remainingBalance) }}</div>
        </div>
      </div>

      <!-- this is only visible if an invoice has been submitted -->
      <p class="text-lg text-gray-400 text-center py-1">Invoice has been submitted</p>
    </div>

    <Modal
      modal-class="max-w-4xl mx-auto"
      :show="showDetails"
      @on:close="showDetails = false"
      :title="`Scope of Work - ${currentPhase.name}`"
    >
      <div class="flex flex-col h-[80vh]">
        <div class="text-gray-500 text-base font-medium mb-5">
          {{ currentPhase.dateRange }}
        </div>

        <div class="flex-1 overflow-y-auto pr-1 custom-scrollbar">
          <div v-for="room in currentPhase.rooms" :key="room.id" class="mb-8">
            <div class="font-bold text-base mb-2">{{ room.name }}</div>
            <div class="flex flex-col gap-3">
              <FormCheckbox
                v-for="task in room.tasks"
                :key="task.id"
                v-model="checkedItems"
                :value="task.id"
                :label="task.description"
              />
            </div>
          </div>
        </div>

        <div class="sticky bottom-0 left-0 right-0 bg-white pt-4 pb-2 px-2 z-10">
          <Button
            primary
            class="w-full py-3 text-base font-semibold transition-colors duration-200"
            @click="showUploader = true"
          >
            Submit Invoice
          </Button>
        </div>
      </div>
    </Modal>

    <Modal :show="showUploader" @on:close="showUploader = false" modal-class="max-w-lg mx-auto">
      <ImageUploader @on:close="showUploader = false" submit-text="Submit Invoice" @on:save="onSave" />
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import Button from '@/components/Form/Button.vue';
import FormCheckbox from '@/components/Form/Checkbox.vue';
import FormSelectInput from '@/components/Form/SelectInput.vue';
import AddressView from '@/components/AddressView.vue';
import Modal from '@/components/Modal.vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import ImageUploader from '@/components/ImageUploader.vue';
import type { IImageObject } from '@/models/file';

interface Task {
  id: string;
  description: string;
}

interface Room {
  id: string;
  name: string;
  tasks: Task[];
}

interface Phase {
  id: number;
  name: string;
  dateRange: string;
  rooms: Room[];
  invoiceTotal: number;
  remainingBalance: number;
}

const selectedDate = ref('2024-03-21');
const currentPhaseIndex = ref(0);
const checkedItems = ref<string[]>(['mb1', 'ba1']);
const showDetails = ref(false);
const showUploader = ref(false);

const dateOptions = [
  { value: '2024-03-21', label: 'Today, 21 March 2024' },
  { value: '2024-03-22', label: 'Tomorrow, 22 March 2024' }
];

const address = '1234 Address Street B, San Antonio, TX 79332';

const phases: Phase[] = [
  {
    id: 1,
    name: 'Demolition',
    dateRange: '25 March 2024 - 05 May 2024',
    invoiceTotal: 1200.0,
    remainingBalance: 3000.0,
    rooms: [
      {
        id: 'master-bathroom',
        name: 'Master Bathroom',
        tasks: [
          {
            id: 'mb1',
            description: 'Remove existing bathroom fixtures and fittings including toilet, sink, shower, and bathtub.'
          },
          {
            id: 'mb2',
            description: 'Demolish existing tile work and remove all wall coverings.'
          },
          {
            id: 'mb3',
            description: 'Remove existing plumbing fixtures and prepare for new installation.'
          }
        ]
      },
      {
        id: 'bedroom-a',
        name: 'Bedroom A',
        tasks: [
          {
            id: 'ba1',
            description: 'Remove existing carpet and flooring materials.'
          },
          {
            id: 'ba2',
            description: 'Remove existing closet systems and prepare for new installation.'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    name: 'Framing',
    dateRange: '06 May 2024 - 20 May 2024',
    invoiceTotal: 2500.0,
    remainingBalance: 500.0,
    rooms: [
      {
        id: 'master-bathroom',
        name: 'Master Bathroom',
        tasks: [
          {
            id: 'mb-f1',
            description: 'Install new wall framing for bathroom layout modifications.'
          },
          {
            id: 'mb-f2',
            description: 'Frame new shower enclosure and bathtub area.'
          }
        ]
      },
      {
        id: 'bedroom-a',
        name: 'Bedroom A',
        tasks: [
          {
            id: 'ba-f1',
            description: 'Install new closet framing and storage systems.'
          },
          {
            id: 'ba-f2',
            description: 'Frame new window openings and door modifications.'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    name: 'Electrical',
    dateRange: '21 May 2024 - 10 June 2024',
    invoiceTotal: 1800.0,
    remainingBalance: 3200.0,
    rooms: [
      {
        id: 'master-bathroom',
        name: 'Master Bathroom',
        tasks: [
          {
            id: 'mb-e1',
            description: 'Install new electrical outlets and lighting fixtures.'
          },
          {
            id: 'mb-e2',
            description: 'Wire new bathroom ventilation system.'
          }
        ]
      },
      {
        id: 'bedroom-a',
        name: 'Bedroom A',
        tasks: [
          {
            id: 'ba-e1',
            description: 'Install new electrical outlets and ceiling lighting.'
          },
          {
            id: 'ba-e2',
            description: 'Wire new closet lighting system.'
          }
        ]
      }
    ]
  }
];

const currentPhase = computed(() => phases[currentPhaseIndex.value]);

function prevPhase(): void {
  if (currentPhaseIndex.value > 0) {
    currentPhaseIndex.value--;
  }
}

function nextPhase(): void {
  if (currentPhaseIndex.value < phases.length - 1) {
    currentPhaseIndex.value++;
  }
}

function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function onSave(images: IImageObject[] | File[]): void {
  console.log('onSave', images);
  showDetails.value = false;
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e5e7eb;
  border-radius: 6px;
  transition: background-color 0.2s ease;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #d1d5db;
}

@media (max-width: 640px) {
  .custom-scrollbar::-webkit-scrollbar {
    width: 4px;
  }
}
</style>
