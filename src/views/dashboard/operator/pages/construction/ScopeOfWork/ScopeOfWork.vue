<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-6 pb-10">
    <section class="w-full space-y-3 max-w-4xl">
      <router-link
        to="#"
        class="w-full bg-primary-200/50 rounded-lg p-3 flex justify-between items-center text-primary-500 shadow-sm mb-5"
      >
        <h2 class="text-base font-medium">Master Scope of Work</h2>
        <FontAwesomeIcon icon="fa-solid fa-chevron-right" class="size-4" />
      </router-link>

      <div class="space-y-3">
        <Accordion :show-chevron="true" :collapsible="true">
          <template #title>
            <span class="text-base font-medium">Phase 1</span>
          </template>
          <template #actions>
            <router-link
              to="scope-of-work/phase/1"
              class="px-3 py-2 text-xs text-primary-500 hover:text-primary-600 bg-primary-50 hover:bg-primary-100 border border-primary-500 rounded-lg transition-colors font-medium"
              title="View Phase 1 Details"
            >
              View details
            </router-link>
          </template>
          <template #content>
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Demolition</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Electric Rough-In</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Plumb Rough-In</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">HVAC Rough-In</span>
                </div>
              </div>
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Framing</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Siding</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Fascia/Soffit</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Roof</span>
                </div>
              </div>
            </div>
          </template>
        </Accordion>

        <Accordion :show-chevron="true" :collapsible="true">
          <template #title>
            <span class="text-base font-medium">Phase 2</span>
          </template>
          <template #actions>
            <router-link
              to="scope-of-work/phase/2"
              class="px-3 py-2 text-xs text-primary-500 hover:text-primary-600 bg-primary-50 hover:bg-primary-100 border border-primary-500 rounded-lg transition-colors font-medium"
              title="View Phase 2 Details"
            >
              View details
            </router-link>
          </template>
          <template #content>
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Insulation</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Drywall</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Interior Paint</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Laminate Flooring</span>
                </div>
              </div>
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Exterior Paint</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Cabinets</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Vanities</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Bathroom Flooring</span>
                </div>
              </div>
            </div>
          </template>
        </Accordion>

        <Accordion :show-chevron="true" :collapsible="true">
          <template #title>
            <span class="text-base font-medium">Phase 3</span>
          </template>
          <template #actions>
            <router-link
              to="scope-of-work/phase/3"
              class="px-3 py-2 text-xs text-primary-500 hover:text-primary-600 bg-primary-50 hover:bg-primary-100 border border-primary-500 rounded-lg transition-colors font-medium"
              title="View Phase 3 Details"
            >
              View details
            </router-link>
          </template>
          <template #content>
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Countertops</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Trim Doors</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Electrical Final</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Plumbing Final</span>
                </div>
              </div>
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Appliances</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Landscaping</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">Touch-Ups</span>
                </div>
                <div class="flex items-center gap-3">
                  <FontAwesomeIcon icon="fa-light fa-circle" class="size-2 text-gray-400" />
                  <span class="text-xs">HVAC Final</span>
                </div>
              </div>
            </div>
          </template>
        </Accordion>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import Accordion from '@/components/Accordion.vue';
</script>

<style scoped></style>
