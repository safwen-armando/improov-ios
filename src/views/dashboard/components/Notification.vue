<template>
  <DashboardLayout>
    <template #append-header>
      <div class="flex justify-between mt-3">
        <div class="text-xl text-primary-800">Notification</div>
        <div class="flex shadow-sm border rounded bg-white py-1 px-2" role="button">
          <FontAwesomeIcon icon="fa-solid fa-bars-filter" class="text-primary-500 text-sm mt-1 me-2" />
          <span class="text-gray-500">Filter</span>
        </div>
      </div>
    </template>
    <div class="my-8 bg-white shadow-md rounded-md p-3 sm:p-4">
      <div class="mb-7">
        <div class="text-base text-black pb-3">Today</div>
        <div class="p-3 sm:p-4 border-b bg-green-100">
          <div class="flex justify-between items-center">
            <div class="text-black">You have received a property offer</div>
            <div class="text-black">02:50 pm</div>
          </div>
          <div class="flex justify-between items-center mt-2">
            <div class="text-black text-primary-500" role="button">Hide</div>
            <div class="h-2 w-2 bg-green-800 rounded-full"></div>
          </div>
          <div class="bg-white rounded-md p-3 flex flex-wrap gap-3 mt-3">
            <img src="https://shorturl.at/doqL6" class="w-[195px] h-[145px]" alt="img" />
            <div class="grow space-y-3">
              <div class="flex justify-between">
                <div>
                  <div class="text-base text-black">$50,000.00</div>
                  <div>San Antonio, TX</div>
                </div>
                <div>
                  <div class="text-red-600 bg-red-100 p-1 rounded-md">NEW OFFER</div>
                </div>
              </div>
              <div class="flex flex-wrap gap-x-8 gap-y-2">
                <div>
                  <div class="text-gray-400">AVR</div>
                  <div class="text-gray-500 mt-1">$200,000.00</div>
                </div>
                <div>
                  <div class="text-gray-400">Est. Repairs</div>
                  <div class="text-gray-500 mt-1">$85,000.00</div>
                </div>
                <div>
                  <div class="text-gray-400">Est. Profit</div>
                  <div class="text-gray-500 mt-1">$30,000.00</div>
                </div>
              </div>
              <Button is-outline class="px-3 py-1.5 rounded-xl">Respond</Button>
            </div>
          </div>
        </div>
        <div class="p-3 sm:p-4 border-b">
          <div class="flex justify-between items-center">
            <div class="text-black">You have received a property offer</div>
            <div class="text-black">02:50 pm</div>
          </div>
          <div class="flex justify-between items-center mt-2">
            <div class="text-black text-primary-500"></div>
            <div class="h-2 w-2 bg-green-800 rounded-full"></div>
          </div>
        </div>
        <div class="p-3 sm:p-4 border-b">
          <div class="flex justify-between items-center">
            <div class="text-black">You have received a property offer</div>
            <div class="text-black">02:50 pm</div>
          </div>
          <div class="flex justify-between items-center mt-2">
            <div class="text-black text-primary-500" role="button">Show</div>
            <div class="h-2 w-2 bg-green-800 rounded-full"></div>
          </div>
        </div>
      </div>
      <div class="mb-7">
        <div class="text-base text-black pb-3 border-b">Yesterday</div>
        <div v-for="i in 2" class="p-3 sm:p-4 border-b">
          <div class="flex justify-between items-center">
            <div class="text-gray-500">You have received a property offer</div>
            <div class="text-black">02:50 pm</div>
          </div>
          <div class="flex justify-between items-center mt-2">
            <div class="text-black text-primary-500" role="button">Show</div>
          </div>
        </div>
      </div>
      <div class="mb-7">
        <div class="text-base text-black pb-3 border-b">Mar 10, 2024</div>
        <div class="p-3 sm:p-4 border-b">
          <div class="flex justify-between items-center">
            <div class="text-gray-500">You have received a property offer</div>
            <div class="text-black">02:50 pm</div>
          </div>
          <div class="flex justify-between items-center mt-2">
            <div class="text-black text-primary-500" role="button">Show</div>
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup lang="ts">
import DashboardLayout from '@/views/layouts/DashboardLayout.old.vue';
import Button from '@/components/Form/Button.vue';
</script>
