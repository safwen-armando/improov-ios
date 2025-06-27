<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-6 pb-10">
    <!-- Master Scope of Work -->
    <section class="w-full space-y-3 max-w-4xl">
      <div class="w-full bg-primary-500/20 rounded-lg p-3 flex justify-between items-center text-primary-800 shadow-sm">
        <h2 class="text-base font-medium">Master Scope of Work</h2>
        <FontAwesomeIcon icon="fa-solid fa-chevron-right" class="size-4" />
      </div>

      <!-- Phase 1 -->
      <Accordion>
        <template #title>
          <div class="flex justify-between items-center w-full">
            <span class="text-base font-medium">Phase 1</span>
          </div>
        </template>
        <template #content>
          <div class="grid grid-cols-2 gap-6 pt-2">
            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Demolition</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Electric Rough-In</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Plumb Rough-In</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">HVAC Rough-In</span>
              </div>
            </div>
            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Framing</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Siding</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Fascia/Soffit</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Roof</span>
              </div>
            </div>
          </div>
        </template>
      </Accordion>

      <!-- Phase 2 -->
      <Accordion>
        <template #title>
          <div class="flex justify-between items-center w-full">
            <span class="text-base font-medium">Phase 2</span>
          </div>
        </template>
        <template #content>
          <div class="grid grid-cols-2 gap-6 pt-2">
            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Insulation</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Drywall</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Interior Paint</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Laminate Flooring</span>
              </div>
            </div>
            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Exterior Paint</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Cabinets</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Vanities</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Bathroom Flooring</span>
              </div>
            </div>
          </div>
        </template>
      </Accordion>

      <!-- Phase 3 -->
      <Accordion>
        <template #title>
          <div class="flex justify-between items-center w-full">
            <span class="text-base font-medium">Phase 3</span>
          </div>
        </template>
        <template #content>
          <div class="grid grid-cols-2 gap-6 pt-2">
            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Countertops</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Trim Doors</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Electrical Final</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Plumbing Final</span>
              </div>
            </div>
            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Appliances</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Landscaping</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">Touch-Ups</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div class="w-2 h-2 bg-gray-300 rounded-full opacity-0"></div>
                </div>
                <span class="text-sm">HVAC Final</span>
              </div>
            </div>
          </div>
        </template>
      </Accordion>
    </section>
  </div>
</template>

<script setup lang="ts">
import Accordion from '@/components/Accordion.vue';
</script>

<style scoped></style>
