<template>
  <DashboardLayout>
    <template #append-header>
      <div class="flex justify-between items-center mt-3">
        <div class="flex">
          <h5 class="font-bold text-base sm:text-xl text-green-800 mr-4">Phase 1</h5>
          <!--          <TradeInterface :trade-id="1" :renovation-id="1" type="badge" name="Demolition" class="text-xs sm:text-sm" />-->
        </div>
        <div class="flex gap-3 sm:gap-8 text-primary-500 text-xs sm:text-sm">
          <div class="text-green-350">View permits</div>
          <div class="flex gap-1 sm:gap-2 items-center" @click="$router.push({ name: 'sow-day-images' })">
            <FontAwesomeIcon icon="fa-regular fa-image" class="text-base sm:text-xl font-medium" />
            <span class="ps-1">Picture</span>
          </div>
        </div>
      </div>
    </template>

    <div class="flex flex-row items-center justify-between mt-8">
      <div class="flex gap-3 items-center">
        <div class="text-xs sm:text-sm">Contractor:</div>
        <div>
          <Avatar :user="user" class="mx-auto" />
        </div>
        <div class="text-green-800 underline text-xs sm:text-sm">Sk company</div>
      </div>
      <div class="flex shadow-sm border rounded bg-white py-1 px-2">
        <FontAwesomeIcon icon="fa-solid fa-bars-filter" class="text-primary-500 text-sm mt-1 me-2" />
        <span class="text-gray-500">Filter</span>
      </div>
    </div>
    <div class="text-sm border-t mt-3">
      <div class="grid grid-cols-1 gap-4 py-5">
        <ActionCard v-for="day in days" :key="day" type="green" :title="`Day ${day}`" :expand="day === 1">
          <template #label><span class="text-xs sm:text-sm">Wednesday, March 21, 2024</span></template>
          <template #content>
            <Loading v-if="scopes == null"></Loading>
            <div v-else class="bg-white rounded-b-lg p-4">
              <div
                v-for="(data, subtitle) in scopes[day]"
                :key="subtitle"
                class="py-2.5 first:pt-0 last:border-b-0 border-b"
              >
                <div>
                  <div class="font-bold">{{ deSlugify(subtitle) }}</div>
                  <ul class="list-disc list-inside">
                    <li v-for="(task, j) in data" :key="j" class="text-xs sm:text-sm text-gray-500 py-1">
                      {{ task.description }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </template>
        </ActionCard>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup lang="ts">
// @deprecated
import ActionCard from '@/components/ActionCard.vue';
import Avatar from '@/components/Avatar.vue';
import DashboardLayout from '@/views/layouts/DashboardLayout.old.vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import Loading from '@/components/Loading.vue';
import type { UserInterface } from '@/models/user';
import { useAuthStore } from '@/stores/auth';
const route = useRoute();
const scopes = ref();

const user = useAuthStore().user as UserInterface;
const days = ref<number[]>([]);

axios.get(`contractor-scopes/${route.params.property_id}`).then(({ data }) => {
  scopes.value = data;
  days.value = Object.keys(scopes.value).map(Number);
});

function deSlugify(slug: string | number) {
  return String(slug)
    .replace(/-/g, ' ')
    .replace(/\b[a-z]/g, ([firstLetter]) => {
      return firstLetter.toUpperCase();
    });
}
</script>
