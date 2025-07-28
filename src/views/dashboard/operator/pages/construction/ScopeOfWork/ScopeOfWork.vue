<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-6 pb-10">
    <section class="w-full space-y-3 max-w-4xl">
      <router-link
        to="#"
        class="w-full bg-primary-200/50 rounded-lg p-3 flex justify-between items-center text-primary-500 shadow-sm mb-5"
      >
        <h2 class="text-base font-medium">Complete Scope of Work</h2>
        <FontAwesomeIcon icon="fa-solid fa-chevron-right" class="size-4" />
      </router-link>

      <div class="space-y-3">
        <Accordion :show-chevron="true" :collapsible="true">
          <template #title>
            <span class="text-base font-medium">Phase 1</span>
          </template>
          <template #content>
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-3">
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Demolition</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Electric Rough-In</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Plumb Rough-In</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">HVAC Rough-In</span>
                </router-link>
              </div>
              <div class="space-y-3">
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Framing</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Siding</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Fascia/Soffit</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Roof</span>
                </router-link>
              </div>
            </div>
          </template>
        </Accordion>

        <Accordion :show-chevron="true" :collapsible="true">
          <template #title>
            <span class="text-base font-medium">Phase 2</span>
          </template>

          <template #content>
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-3">
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Insulation</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Drywall</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Interior Paint</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Laminate Flooring</span>
                </router-link>
              </div>
              <div class="space-y-3">
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Exterior Paint</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Cabinets</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Vanities</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Bathroom Flooring</span>
                </router-link>
              </div>
            </div>
          </template>
        </Accordion>

        <Accordion :show-chevron="true" :collapsible="true">
          <template #title>
            <span class="text-base font-medium">Phase 3</span>
          </template>

          <template #content>
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-3">
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Countertops</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Trim Doors</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Electrical Final</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Plumbing Final</span>
                </router-link>
              </div>
              <div class="space-y-3">
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Appliances</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Landscaping</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">Touch-Ups</span>
                </router-link>
                <router-link
                  to="/renovations/1/scope-of-work/phase/1/trade/demolition"
                  class="flex items-center gap-3 text-primary-500 underline"
                >
                  <span class="text-sm font-medium">HVAC Final</span>
                </router-link>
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
