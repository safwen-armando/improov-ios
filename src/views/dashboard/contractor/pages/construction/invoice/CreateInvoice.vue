<template>
  <div class="px-3 sm:px-5 lg:px-10 pb-10">
    <div class="max-w-4xl mx-auto">
      <div class="grid grid-cols-2 gap-6 lg:gap-8 mb-6">
        <div class="space-y-3">
          <h3 class="text-sm font-medium text-gray-500">Billed To:</h3>
          <div class="flex items-center space-x-3">
            <div
              class="shrink-0 size-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold text-xs"
            >
              SK
            </div>
            <div>
              <h4 class="font-bold text-gray-900">SK Company</h4>
              <p class="text-xs text-gray-700">1234 Address Street B, San Antonio, TX 79332</p>
            </div>
          </div>
        </div>

        <div class="space-y-3 text-right text-xs">
          <h3 class="text-sm font-medium text-gray-500">Pay Information:</h3>
          <div class="space-y-1">
            <p class="text-gray-900">Dummy Bank</p>
            <p class="text-gray-900">John Doe</p>
            <p class="text-gray-900">1234567890</p>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        <h3 class="text-sm font-medium text-gray-500">Items</h3>

        <div class="space-y-3">
          <Accordion
            v-for="(item, index) in invoiceItems"
            :key="index"
            :title="item.title"
            variant="default"
            :default-open="true"
            class="bg-white border border-gray-200 rounded-lg"
          >
            <template #title>
              <div class="flex items-center justify-between w-full">
                <span class="font-semibold text-gray-900">{{ item.title }}</span>
              </div>
            </template>

            <template #content>
              <div class="space-y-3">
                <div class="text-sm text-gray-600 leading-relaxed space-y-2">
                  <p>
                    Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur. Egestas volutpat amet et augue malesuada egestas dictum.
                  </p>
                </div>

                <div class="flex justify-between items-center pt-3 border-t border-gray-100">
                  <span class="text-xs text-gray-500">Unit Price</span>
                  <span class="font-bold text-gray-900">{{ item.price }}</span>
                </div>
              </div>
            </template>
          </Accordion>
        </div>

        <div class="w-full flex justify-between items-center px-2 py-3 text-lg">
          <p class="font-semibold text-gray-500">TOTAL</p>
          <p class="font-bold text-gray-700">$4,050.00</p>
        </div>

        <Button primary class="w-full"> Submit Invoice </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Accordion from '@/components/Accordion.vue';
import Button from '@/components/Form/Button.vue';

const invoiceItems = ref([
  {
    title: '#01 Master Bathroom',
    price: '$1,050.00'
  },
  {
    title: '#02 Kitchen Remodel',
    price: '$2,250.00'
  },
  {
    title: '#03 Living Room',
    price: '$1,800.00'
  }
]);
</script>
