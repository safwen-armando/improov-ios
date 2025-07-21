<template>
  <div v-if="isLoadingComps">
    <Loading />
  </div>
  <div v-else class="flex flex-col w-full bg-gray-50 h-[calc(100vh-200px)]">
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="container mx-auto px-4 py-3">
        <div class="flex items-center justify-between gap-4 sm:gap-10">
          <h1 class="text-primary-800 text-xs sm:text-sm flex-1">
            {{ subjectProperty?.address?.address_raw }}
          </h1>

          <span class="px-2 py-1 bg-primary-100 text-primary-800 font-semibold rounded-md text-xs sm:text-sm ml-auto">
            {{ (compsData.comparables?.length ?? 0) + (compsData.non_comparables?.length ?? 0) }} Comparables
          </span>
        </div>
      </div>
    </header>

    <div class="flex flex-col md:flex-row flex-1 overflow-hidden min-h-full">
      <MapView
        :comps-data="{
          comparables: sortedComps,
          non_comparables: sortedNonComparables,
          subjectProperty
        }"
        :selected-property-id="selectedProperty?.id"
        @select="selectProperty"
        class="w-full !h-1/2 md:!h-[80vh]"
      />

      <div class="w-full flex flex-col border-t border-gray-200 bg-white h-1/2 md:h-[80vh]">
        <div class="flex-1 flex flex-col overflow-hidden h-full">
          <div class="overflow-y-auto flex-1 h-full py-4">
            <div class="h-full overflow-y-auto space-y-4">
              <div>
                <h3 class="font-semibold text-sm sm:text-base px-4 mb-1">Subject property</h3>
                <div v-if="subjectProperty">
                  <div
                    :id="`property-${subjectProperty.id}`"
                    class="bg-gray-100 bg-opacity-50 rounded-lg mx-2 border border-gray-100"
                  >
                    <PropertyCard
                      :index="0"
                      :property="subjectProperty"
                      :selected="selectedProperty?.id === subjectProperty.id"
                      :isSubjectProperty="true"
                      @select="selectProperty(subjectProperty as IPropertyLead)"
                      @agentRemarks="showDetailsModal = true"
                    />
                  </div>
                </div>
              </div>

              <hr />

              <template v-if="compsData.comparables?.length">
                <div>
                  <h3 class="font-semibold text-sm sm:text-base px-4 mb-1">Comparables</h3>
                  <ul class="divide-y divide-gray-100 space-y-5">
                    <li
                      v-for="(property, i) in sortedComps"
                      :key="property.id"
                      :id="`property-${property.id}`"
                      :class="[
                        'mx-2 transition-colors duration-200 border border-gray-100',
                        selectedProperty?.id === property.id
                          ? 'bg-[#047857] bg-opacity-15'
                          : 'bg-[#10b981] bg-opacity-5'
                      ]"
                    >
                      <PropertyCard
                        :index="i + 1"
                        :property="property as IPropertyLead"
                        :selected="selectedProperty?.id === property.id"
                        :isSubjectProperty="false"
                        @select="selectProperty(property)"
                        @agentRemarks="showDetailsModal = true"
                      />
                    </li>
                  </ul>
                </div>

                <hr class="my-4 bg-red-500" />
              </template>

              <div v-if="compsData.non_comparables?.length">
                <h3 class="font-semibold text-sm sm:text-base px-4 mb-1">Sold Non-Comparables</h3>
                <ul class="divide-y divide-gray-100 space-y-5">
                  <li
                    v-for="(property, i) in sortedNonComparables"
                    :key="property.id"
                    :id="`property-${property.id}`"
                    :class="[
                      'mx-2 transition-colors duration-200 border border-gray-100',
                      selectedProperty?.id === property.id ? 'bg-[#990013] bg-opacity-15' : 'bg-[#e30613] bg-opacity-5'
                    ]"
                  >
                    <PropertyCard
                      :index="i + sortedComps.length + 1"
                      :property="property as IPropertyLead"
                      :selected="selectedProperty?.id === property.id"
                      :isSubjectProperty="false"
                      @select="selectProperty(property)"
                      @agentRemarks="showDetailsModal = true"
                    />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
//import Button from '@/components/Form/Button.vue';
import MapView from '@/components/MapView.vue';
import PropertyCard from '@/components/PropertyCard.vue';
import type { CompData, IPropertyLead } from '@/models/property';
import Loading from './Loading.vue';

const props = defineProps<{
  compsData: CompData;
  isLoadingComps: boolean;
}>();

defineEmits(['close']);

declare global {
  interface Window {
    google: typeof google;
  }
}

const sortedComps = computed(() => {
  return [...(props.compsData.comparables || [])].sort(
    (a, b) => (b.listing?.price_sold ?? 0) - (a.listing?.price_sold ?? 0)
  );
});

const sortedNonComparables = computed(() => {
  return [...(props.compsData.non_comparables || [])].sort(
    (a, b) => (b.listing?.price_sold ?? 0) - (a.listing?.price_sold ?? 0)
  );
});

const selectedProperty = ref<IPropertyLead | null>(null);
const showDetailsModal = ref(false);

const subjectProperty = computed(() => props.compsData.subjectProperty as IPropertyLead);

const selectProperty = (property: IPropertyLead) => {
  selectedProperty.value = property;
};
</script>
