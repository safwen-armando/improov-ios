<template>
  <DashboardLayout>
    <template #header>
      <div class="mx-auto w-11/12 sm:w-10/12 -mt-6 sm:-mt-10 text-right pb-4 text-primary-800" role="button">
        <FontAwesomeIcon icon="fa-light fa-calendar" />
        <span class="ms-2">Calendar</span>
      </div>
    </template>

    <PropertyList
      title="Invoices"
      :properties="properties"
      :status-colors="{
        'Completed': 'blue',
        'In Progress': 'green'
      }"
      status-class="!rounded-md"
      :show-location-icon="true"
    >
      <!--      <template #card:footer="{ property }">
              <div class="mt-3 space-y-1 text-gray-500">
                <div class="flex justify-between">
                  <div class="text-xs">Total Paid</div>
                  <div class="font-semibold">${{ property.total_paid }}</div>
                </div>
                <div class="flex justify-between">
                  <div class="text-xs">Remaining Balance</div>
                  <div class="font-semibold">${{ property.remaining_balance }}</div>
                </div>
              </div>
            </template>-->
    </PropertyList>
  </DashboardLayout>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import DashboardLayout from '@/views/layouts/DashboardLayout.old.vue';
import PropertyList from '@/views/dashboard/components/property/PropertyList.vue';

const properties = [
  {
    images: [
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg'
    ],
    address: '1234 Address Street B, San Antonio, TX 79332',
    renovation_id: 1,
    // total_paid: 1000,
    // remaining_balance: 4000,
    status: 'In Progress',
    start_date: ''
  },
  {
    images: [
      'https://www.drywallproscleveland.com/wp-content/uploads/2021/02/Cleveland-Drywall-Pros-Drywall-Repair-2.jpg'
    ],
    address: '1234 Address Street B, San Antonio, TX 79332',
    renovation_id: 1,
    // total_paid: 1000,
    // remaining_balance: 4000,
    status: 'In Progress',
    start_date: ''
  },
  {
    images: ['https://production-next-images-cdn.thumbtack.com/i/333343728770621458/width/2200.webp'],
    address: '1234 Address Street B, San Antonio, TX 79332',
    renovation_id: 1,
    // total_paid: 1000,
    // remaining_balance: 4000,
    status: 'In Progress',
    start_date: ''
  },
  {
    images: ['https://danikaplumbing.com/wp-content/uploads/2021/11/blog-featured-img-_0006_professional-plumbing.jpg'],
    address: '1234 Address Street B, San Antonio, TX 79332',
    renovation_id: 1,
    // total_paid: 5000,
    // remaining_balance: 0,
    status: 'Completed',
    start_date: ''
  }
];
</script>
