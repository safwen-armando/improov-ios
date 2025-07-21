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
        class="w-full !h-[45%] md:!h-[70vh]"
      />

      <div class="w-full flex flex-col border-t border-gray-200 bg-white h-[55%] md:h-[70vh]">
        <div class="flex-1 flex flex-col overflow-hidden h-full">
          <div class="overflow-y-auto flex-1 h-full">
            <div class="h-full overflow-y-auto">
              <div class="mb-4 py-4">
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

              <div class="sticky top-0 bg-white border-b border-gray-200 mb-4 z-10 shadow-sm">
                <nav class="flex space-x-0" aria-label="Tabs">
                  <button
                    @click="activeTab = 'comparables'"
                    :class="[
                      'py-2 px-3 text-xs font-medium border-b-2 transition-colors duration-200 whitespace-nowrap',
                      activeTab === 'comparables'
                        ? 'border-primary-600 text-primary-700 bg-primary-50'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    ]"
                    :disabled="!compsData.comparables?.length"
                  >
                    Comparables
                    <span
                      v-if="compsData.comparables?.length"
                      class="ml-1 bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full text-xs"
                    >
                      {{ compsData.comparables.length }}
                    </span>
                  </button>
                  <button
                    @click="activeTab = 'non-comparables'"
                    :class="[
                      'py-2 px-3 text-xs font-medium border-b-2 transition-colors duration-200 whitespace-nowrap',
                      activeTab === 'non-comparables'
                        ? 'border-primary-600 text-primary-700 bg-primary-50'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    ]"
                    :disabled="!compsData.non_comparables?.length"
                  >
                    Non-Comparables
                    <span
                      v-if="compsData.non_comparables?.length"
                      class="ml-1 bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full text-xs"
                    >
                      {{ compsData.non_comparables.length }}
                    </span>
                  </button>
                </nav>
              </div>

              <div class="space-y-4">
                <div v-if="activeTab === 'comparables' && compsData.comparables?.length">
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

                <div v-if="activeTab === 'non-comparables' && compsData.non_comparables?.length">
                  <ul class="divide-y divide-gray-100 space-y-5">
                    <li
                      v-for="(property, i) in sortedNonComparables"
                      :key="property.id"
                      :id="`property-${property.id}`"
                      :class="[
                        'mx-2 transition-colors duration-200 border border-gray-100',
                        selectedProperty?.id === property.id
                          ? 'bg-[#990013] bg-opacity-15'
                          : 'bg-[#e30613] bg-opacity-5'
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

                <div
                  v-if="
                    (activeTab === 'comparables' && !compsData.comparables?.length) ||
                    (activeTab === 'non-comparables' && !compsData.non_comparables?.length)
                  "
                  class="text-center py-8 text-gray-500"
                >
                  <p class="text-sm">No {{ activeTab === 'comparables' ? 'comparables' : 'non-comparables' }} found</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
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
const activeTab = ref<'comparables' | 'non-comparables'>('comparables');

const subjectProperty = computed(() => props.compsData.subjectProperty as IPropertyLead);

// Set default active tab based on available data
onMounted(() => {
  if (!props.compsData.comparables?.length && props.compsData.non_comparables?.length) {
    activeTab.value = 'non-comparables';
  }
});

const selectProperty = (property: IPropertyLead) => {
  selectedProperty.value = property;

  // Determine which tab the property belongs to and switch if necessary
  const isComparable = props.compsData.comparables?.some((comp) => comp.id === property.id);
  const isNonComparable = props.compsData.non_comparables?.some((comp) => comp.id === property.id);

  // Switch to appropriate tab if not already there
  if (isComparable && activeTab.value !== 'comparables') {
    activeTab.value = 'comparables';
  } else if (isNonComparable && activeTab.value !== 'non-comparables') {
    activeTab.value = 'non-comparables';
  }

  // Scroll to the property after a short delay to allow tab switch to complete
  setTimeout(() => {
    const propertyElement = document.getElementById(`property-${property.id}`);
    if (propertyElement) {
      // Get the sticky tab navigation height for offset
      const tabNavElement = propertyElement.closest('.overflow-y-auto')?.querySelector('.sticky');
      const tabHeight = tabNavElement ? tabNavElement.getBoundingClientRect().height : 60; // fallback to 60px

      // Calculate the target scroll position with offset
      const container = propertyElement.closest('.overflow-y-auto');
      if (container) {
        const containerRect = container.getBoundingClientRect();
        const elementRect = propertyElement.getBoundingClientRect();
        const scrollTop = container.scrollTop;
        const targetPosition = scrollTop + (elementRect.top - containerRect.top) - tabHeight - 8; // 8px additional margin

        container.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: 'smooth'
        });
      }
    }
  }, 100);
};
</script>
