<template>
  <div class="bg-white shadow-white-500/50 py-3 rounded-lg">
    <PropertyOverviewLayout
      :images="renovation.images"
      :revenue="(renovation as IContractorRenovation)?.revenue"
      :price-label="priceLabel"
      :attributes="attributes"
      :is-busy="isBusy"
      :address="address"
      @on:accept="emit('on:accept')"
      @on:decline="emit('on:decline')"
      :price="price"
      :show-actions="showActions"
      :btn-accept-text="btnAcceptText"
    >
      <slot />
    </PropertyOverviewLayout>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import PropertyOverviewLayout from '@/views/dashboard/components/property/components/PropertyOverviewLayout.vue';
import type { IContractorRenovation, IOperatorRenovation, IRenovation } from '@/models/property';

const emit = defineEmits<{
  (e: 'on:decline'): void;
  (e: 'on:accept'): void;
}>();

const props = defineProps<{
  renovation: IContractorRenovation | IOperatorRenovation | IRenovation;
  address?: string;
  isBusy?: boolean;
  showActions?: boolean;
  btnAcceptText?: string;
  priceLabel?: string;
  price?: number | null;
}>();

const attributes = computed(() => {
  return [
    props.renovation.bedrooms_count + ' <small class="text-gray-500">Beds</small>',
    props.renovation.bathrooms_count_full + ' <small class="text-gray-500">Baths</small>',
    props.renovation.living_area + ' <small class="text-gray-500">Sqft</small>',
    props.renovation.year_built + ' <small class="text-gray-500">Year Built</small>'
  ];
});
</script>
