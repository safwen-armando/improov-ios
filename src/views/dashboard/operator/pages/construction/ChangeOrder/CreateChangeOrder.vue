<template>
  <div class="px-3 sm:px-6 lg:px-8 pb-10">
    <div class="max-w-2xl">
      <div class="bg-gray-50 md:bg-white md:rounded-lg md:shadow-sm md:border md:border-gray-100 space-y-6 md:p-5">
        <!-- Trade Selection -->
        <div class="space-y-1">
          <label class="block text-xs sm:text-sm font-medium text-gray-700">Trade</label>
          <SelectInput v-model="selectedTrade" :options="trades" placeholder="Select a trade" class="w-full border" />
        </div>

        <!-- Change Order Amount -->
        <div class="space-y-1">
          <label class="block text-xs sm:text-sm font-medium text-gray-700">Change Order Amount</label>
          <Input v-model="amount" type="number" placeholder="0.00" class="w-full border">
            <template #prepend>
              <span class="text-gray-500 text-sm">$</span>
            </template>
          </Input>
        </div>

        <!-- Description -->
        <div class="space-y-1">
          <label class="block text-xs sm:text-sm font-medium text-gray-700">Description</label>
          <TextArea
            v-model="description"
            :rows="3"
            placeholder="Enter change order description..."
            class="w-full border"
          />
        </div>

        <!-- Date Range -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div class="space-y-1">
            <label class="block text-xs sm:text-sm font-medium text-gray-700">Start Date</label>
            <Input v-model="startDate" type="date" class="w-full border" />
          </div>
          <div class="space-y-1">
            <label class="block text-xs sm:text-sm font-medium text-gray-700">End Date</label>
            <Input v-model="endDate" type="date" class="w-full border" />
          </div>
        </div>

        <!-- Take Before Pictures -->
        <div class="space-y-1">
          <label class="block text-xs sm:text-sm font-medium text-gray-700">Before Pictures</label>
          <FileUploader
            v-model="beforePictures"
            placeholder="Take Before Pictures"
            accept="image/*"
            :multiple="true"
            :allow-photo="true"
            class="w-full"
            @changed="handlePicturesChanged"
          />
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-3 pt-2">
          <Button is-outline class="w-full sm:w-auto order-2 sm:order-1" size="md" @click="handleCancel">
            Cancel
          </Button>
          <Button
            :disabled="!isFormValid"
            class="w-full sm:flex-1 order-1 sm:order-2"
            size="md"
            @click="verifyInformation"
          >
            Verify Information
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import SelectInput from '@/components/Form/SelectInput.vue';
import Input from '@/components/Form/Input.vue';
import TextArea from '@/components/Form/TextArea.vue';
import Button from '@/components/Form/Button.vue';
import FileUploader from '@/components/Form/fileUploader/FileUploader.vue';
import type { TempFile } from '@/models/file';

const router = useRouter();

const constructionId = computed(() => {
  return router.currentRoute.value.params.id;
});

// Form data
const selectedTrade = ref('drywall');
const amount = ref('0.00');
const description = ref('Replace 6 studs in master bathroom shower');
const startDate = ref('2024-01-01');
const endDate = ref('2024-01-04');
const beforePictures = ref<TempFile[]>([]);

// Available trades
const trades = ref([
  { value: 'electrical', label: 'Electrical' },
  { value: 'demolition', label: 'Demolition' },
  { value: 'hvac', label: 'HVAC' },
  { value: 'framing', label: 'Framing' },
  { value: 'flooring', label: 'Flooring' },
  { value: 'drywall', label: 'Drywall' },
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'painting', label: 'Painting' }
]);

// Form validation
const isFormValid = computed(() => {
  return (
    selectedTrade.value &&
    amount.value &&
    parseFloat(amount.value) > 0 &&
    description.value.trim() &&
    startDate.value &&
    endDate.value
  );
});

// Methods
const handlePicturesChanged = (files: TempFile[]) => {
  beforePictures.value = files;
};

const handleCancel = () => {
  router.push(`/construction/${constructionId.value}/change-order`);
};

const verifyInformation = () => {
  if (!isFormValid.value) return;

  // TODO: Submit change order
  console.log('Verify information', {
    constructionId: constructionId.value,
    trade: selectedTrade.value,
    amount: amount.value,
    description: description.value,
    startDate: startDate.value,
    endDate: endDate.value,
    beforePictures: beforePictures.value
  });

  // Navigate back to change order list
  router.push(`/construction/${constructionId.value}/change-order`);
};
</script>
