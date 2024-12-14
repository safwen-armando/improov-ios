<template>
  <DashboardLayout>
    <template #append-header>
      <div class="flex justify-between">
        <div class="flex gap-1 sm:gap-2 items-center font-semibold text-green-800">
          <FontAwesomeIcon icon="fa-regular fa-image" class="text-base" />
          <span class="px-1 sm:px-2 text-base">Picture</span>
        </div>
        <div class="flex gap-5 items-center">
          <h5 class="text-base text-green-800">Phase 1</h5>
          <!--          <TradeInterface :trade-id="1" :renovation-id="1" type="badge" name="Demolition" class="text-xs" />-->
        </div>
      </div>
    </template>
    <template #default>
      <div class="flex gap-x-2 sm:gap-x-3 my-4">
        <div
          v-for="day in ['All Day', 'Today', 'Day 3', 'Day 2', 'Day 1']"
          class="text-center rounded-2xl text-xs sm:text-sm bg-gray-200 px-3 py-1 sm:py-0.5"
          :class="{ 'bg-primary-500 text-white': day === 'All Day' }"
          :key="day"
        >
          {{ day }}
        </div>
      </div>
      <div class="border-t py-2">
        <div class="overflow-hidden" v-for="(x, index) in listingImages" :key="index">
          <ActionCard type="green" class="my-2" expand :title="`${x.day}`">
            <template #label><span class="sm:text-sm text-xs">Wednesday, March 21, 2024</span></template>
            <template #content>
              <div class="flex justify-around items-stretch gap-2 p-2 mb-4 bg-white rounded-b-lg">
                <div
                  class="flex items-center justify-center w-full sm:h-[15vw] sm:py-3 sm:px-4 rounded-b-lg"
                  v-for="(image, imageIndex) in x.images"
                  :key="imageIndex"
                  @click="showGallery = true"
                >
                  <img :src="image" class="rounded-lg max-h-full max-w-full" alt="" />
                </div>
              </div>
            </template>
          </ActionCard>
        </div>
      </div>

      <Modal :show="showGallery" title="Photo Gallery" @on:close="showGallery = false">
        <Gallery
          :images="[
            'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg',
            'https://www.drywallproscleveland.com/wp-content/uploads/2021/02/Cleveland-Drywall-Pros-Drywall-Repair-2.jpg',
            'https://production-next-images-cdn.thumbtack.com/i/333343728770621458/width/2200.webp',
            'https://danikaplumbing.com/wp-content/uploads/2021/11/blog-featured-img-_0006_professional-plumbing.jpg',
            'https://moyerelectric.net/_img/8/res-utility.webp',
            'https://i0.wp.com/pinchplateparty.com/wp-content/uploads/2023/03/PinchPlateParty_Basement_Week_2_HVAC3.jpg?resize=1024%2C683&ssl=1',
            'https://mattcremona.com/wp-content/uploads/2023/05/1-getting-started.jpg',
            'https://media.istockphoto.com/id/1308574902/photo/painting-the-room.jpg?s=612x612&w=0&k=20&c=v26d91VrYEJbbHjsM850cozwZbC7x4ox9EqsPgk6jhY='
          ]"
        />
      </Modal>
    </template>
  </DashboardLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Modal from '@/components/Modal.vue';
import Gallery from '@/views/dashboard/components/property/Gallery.vue';
import DashboardLayout from '@/views/layouts/DashboardLayout.old.vue';
import ActionCard from '@/components/ActionCard.vue';
// import TradeInterface from '@/components/TradeInterface.vue';

const listingImages = [
  {
    day: 'Today (Day 4)',
    date: 'Wednesday, March 21, 2024',
    images: [
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg',
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg',
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg'
    ]
  },
  {
    day: 'Day 3',
    date: 'Wednesday, March 22, 2024',
    images: [
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg',
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg',
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg'
    ]
  },
  {
    day: 'Day 2',
    date: 'Wednesday, March 23, 2024',
    images: [
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg',
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg',
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg'
    ]
  },
  {
    day: 'Day 1',
    date: 'Wednesday, March 24, 2024',
    images: [
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg',
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg',
      'https://ridoutlumber.com/wp-content/uploads/2021/03/new-construction-wood-home-framing-abstract-new-co-Ridout-Lumber.jpg'
    ]
  }
];

const showGallery = ref<boolean>(false);
</script>

<style scoped lang="scss"></style>
