<template>
  <DashboardLayout>
    <template #header>
      <div class="flex justify-center">
        <div class="w-11/12 sm:w-10/12 py-3">
          <div class="sm:flex justify-between items-center">
            <div class="text-primary-800 text-base font-semibold">Electrical Rough-In Permits and Inspections</div>
            <div class="text-right">
              <FontAwesomeIcon icon="fa-light fa-location-dot" class="text-primary-800" />
              <span class="text-xs sm:text-sm ms-1">1234 Address Street B, San Antonio, TX 79332</span>
            </div>
          </div>
        </div>
      </div>
    </template>
    <div class="space-y-8 py-8">
      <ActionCard title="Permits" expand type="green">
        <template #label><span class="sm:text-sm text-xs">Wednesday, March 21, 2024</span></template>
        <template #content>
          <div class="bg-white rounded-b-lg sm:p-6 p-3">
            <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              <img
                v-for="i in 3"
                @click="isShowGallery = true"
                src="https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg"
                class="w-full h-[157px] rounded-lg cursor-pointer"
                alt="img"
                :key="i"
              />
            </div>
          </div>
        </template>
      </ActionCard>
      <ActionCard title="Inspections" expand type="green">
        <template #label><span class="sm:text-sm text-xs">Wednesday, March 21, 2024</span></template>
        <template #content>
          <div class="bg-white rounded-b-lg sm:p-6 p-3">
            <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              <img
                v-for="i in 5"
                @click="isShowGallery = true"
                src="https://www.drywallproscleveland.com/wp-content/uploads/2021/02/Cleveland-Drywall-Pros-Drywall-Repair-2.jpg"
                class="w-full h-[157px] rounded-lg cursor-pointer"
                alt="img"
                :key="i"
              />
            </div>
            <div class="flex justify-end mt-4 border-t pt-4">
              <div class="w-full sm:w-2/3 flex gap-4">
                <Button class="w-1/2 font-normal">Passed Inspections</Button>
                <Button class="w-1/2 bg-red-600 text-white font-normal">Failed Inspections</Button>
              </div>
            </div>
          </div>
        </template>
      </ActionCard>
    </div>
    <Modal :show="isShowGallery" title="Photo Gallery" @on:close="isShowGallery = false">
      <Gallery :images="galleryImages" />
    </Modal>
  </DashboardLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import DashboardLayout from '@/views/layouts/DashboardLayout.old.vue';
import ActionCard from '@/components/ActionCard.vue';
import Button from '@/components/Form/Button.vue';
import Modal from '@/components/Modal.vue';
import Gallery from '@/views/dashboard/components/property/Gallery.vue';

const isShowGallery = ref<boolean>(false);

const galleryImages = [
  'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg',
  'https://www.drywallproscleveland.com/wp-content/uploads/2021/02/Cleveland-Drywall-Pros-Drywall-Repair-2.jpg',
  'https://production-next-images-cdn.thumbtack.com/i/333343728770621458/width/2200.webp',
  'https://danikaplumbing.com/wp-content/uploads/2021/11/blog-featured-img-_0006_professional-plumbing.jpg',
  'https://moyerelectric.net/_img/8/res-utility.webp',
  'https://i0.wp.com/pinchplateparty.com/wp-content/uploads/2023/03/PinchPlateParty_Basement_Week_2_HVAC3.jpg?resize=1024%2C683&ssl=1',
  'https://mattcremona.com/wp-content/uploads/2023/05/1-getting-started.jpg',
  'https://media.istockphoto.com/id/1308574902/photo/painting-the-room.jpg?s=612x612&w=0&k=20&c=v26d91VrYEJbbHjsM850cozwZbC7x4ox9EqsPgk6jhY='
];
</script>
