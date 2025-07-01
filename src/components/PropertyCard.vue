<template>
  <div
    class="transition-all duration-200 lg:hover:bg-primary-200/20 border border-transparent"
    :class="{
      'bg-primary-200/30 !border-primary-200/60': selected,
      '!border-yellow-200 shadow-md shadow-yellow-200/40 bg-gradient-to-br from-yellow-200/30 to-yellow-200/10 ':
        property.lead?.lead_comps?.some((comp) => comp.is_saved) || false
    }"
  >
    <button @click="$emit('select')" class="w-full text-left p-2 sm:p-3 flex items-start">
      <div class="mr-2 sm:mr-3 flex-shrink-0">
        <div
          @click.stop="openGallery"
          class="w-20 sm:w-32 aspect-video rounded-md overflow-hidden bg-gray-200 cursor-pointer"
        >
          <img
            v-if="property.images.length > 0"
            :src="property.images[0].path"
            alt="Property"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
      <div class="flex-1 min-w-0">
        <h2 class="text-xs sm:text-base font-semibold mb-1">
          <span v-if="property.lead?.lead_comps?.some((comp) => comp.is_saved) || props.isSubjectProperty">{{
            index > 0 ? `Comp ${index}` : 'Subject'
          }}</span>
          <span v-else>
            {{ index > 0 && `Non Comparable ${index}` }}
          </span>
          <span
            v-if="property.listing?.listing_status"
            class="ml-1 sm:ml-2 px-1.5 sm:px-2 py-0.5 text-xxs rounded"
            :class="property.listing?.listing_status?.abbreviation === 'SLD' ? 'bg-gray-100' : 'bg-primary-200/50'"
          >
            {{ property.listing?.listing_status?.abbreviation }}
          </span>
        </h2>
        <div class="flex justify-between items-start">
          <h3 class="font-medium text-xxs sm:text-xs text-gray-900 truncate pr-1">
            {{ property.address.address_raw }}
          </h3>
        </div>

        <p class="text-xxs sm:text-xs text-gray-800 font-medium mt-1">
          <span class="text-gray-600">{{ props.isSubjectProperty ? 'Purchase Price:' : 'Sold Price:' }}</span>
          {{ moneyFormat(getPrice() || 0) }}
        </p>

        <div class="mt-1 sm:mt-2 text-xxs text-gray-500 flex flex-wrap gap-x-2 sm:gap-x-4 gap-y-1">
          <span>{{ property.bedrooms_count }} bed</span>
          <span>{{ property.bathrooms_count_full + property.bathrooms_count_half / 2 }} bath</span>
          <span>{{ property.living_area.toLocaleString() }} sqft</span>
          <span>{{ property.year_built }} Year Built</span>
          <span class="text-xxs"
            >{{ property.listing?.days_on_market || 0 }}/{{ property.listing?.days_on_market_cumulative || 0 }} DOM/CDOM
          </span>
          <span
            v-if="!property.lead?.lead_comps?.some((comp) => comp.is_saved) && !props.isSubjectProperty"
            class="text-xxs text-red-500 inline-block"
            >Sold Non-Comparable</span
          >
        </div>
      </div>
      <div class="ml-1 sm:ml-2 flex-shrink-0">
        <AppButton class="text-xxs px-3 py-1 sm:py-2" primary @click.stop="showAgentRemarks = true">
          <span class="hidden sm:inline">Agent</span> Remarks
        </AppButton>
      </div>
    </button>
  </div>

  <Modal :show="showGallery" @on:close="showGallery = false" title="Property Gallery">
    <Gallery :images="property.images.map((img) => img.path)" />
  </Modal>

  <Modal
    modal-class="max-w-3xl mx-auto"
    :show="showAgentRemarks"
    @on:close="showAgentRemarks = false"
    title="Agent Remarks"
  >
    <div class="text-sm text-gray-800">
      <span v-if="property.listing?.agent_remarks">
        {{ property.listing?.agent_remarks }}
      </span>
      <p v-else class="text-center p-10">No Agent Remarks</p>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { moneyFormat } from '@/helpers/money';
import type { IPropertyLead } from '@/models/property';
import Button from '@/components/Form/Button.vue';
import Modal from '@/components/Modal.vue';
import Gallery from '@/views/dashboard/components/property/Gallery.vue';

const props = defineProps<{
  property: IPropertyLead;
  selected: boolean;
  isSubjectProperty?: boolean;
  index: number;
}>();

const showAgentRemarks = ref<boolean>(false);

defineEmits(['select', 'agentRemarks']);

const AppButton = Button;

const showGallery = ref(false);

function openGallery() {
  showGallery.value = true;
}

function getPrice() {
  if (props.isSubjectProperty) return props.property.lead?.after_repair_value;
  return props.property.listing?.price_sold;
}
</script>
