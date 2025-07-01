<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-8 pb-10">
    <!-- Materials Grid -->
    <section class="w-full max-w-4xl">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        <router-link
          v-for="material in materials"
          :key="material.name"
          :to="`material/${material.slug}`"
          class="bg-white shadow-md border border-gray-200 hover:shadow-lg transition-all duration-200 cursor-pointer group block rounded-md"
        >
          <!-- Material Image -->
          <div class="w-full aspect-square overflow-hidden mb-3 bg-gray-50 flex items-center justify-center">
            <img
              v-if="material.image"
              :src="material.image"
              :alt="material.name"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 p-10 bg-white"
            />
            <div v-else class="w-12 h-12 bg-gray-200 flex items-center justify-center">
              <FontAwesomeIcon icon="fa-solid fa-box" class="text-gray-400 text-xl" />
            </div>
          </div>

          <!-- Material Name -->
          <div class="text-center p-2 md:p-4">
            <h3 class="text-sm font-medium text-gray-800 group-hover:text-primary-500 transition-colors">
              {{ material.name }}
            </h3>
          </div>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Material {
  id: string;
  name: string;
  slug: string;
  image?: string;
  count?: number;
}

const materials = ref<Material[]>([
  {
    id: '1',
    name: 'Framing',
    slug: 'framing',
    image: '/images/material/framing.png',
    count: 12
  },
  {
    id: '2',
    name: 'Plumbing',
    slug: 'plumbing',
    image: '/images/material/plumbing.png',
    count: 8
  },
  {
    id: '3',
    name: 'Electrical',
    slug: 'electrical',
    image: '/images/material/electrical.png',
    count: 15
  },
  {
    id: '4',
    name: 'HVAC',
    slug: 'hvac',
    image: '/images/material/hvac.png',
    count: 5
  },
  {
    id: '5',
    name: 'Tile/Flooring',
    slug: 'tile-flooring',
    image: '/images/material/flooring.png',
    count: 20
  },
  {
    id: '6',
    name: 'Drywall',
    slug: 'drywall',
    image: '/images/material/drywall.png',
    count: 18
  },
  {
    id: '7',
    name: 'Roofing',
    slug: 'roofing',
    image: '/images/material/roofing.png',
    count: 10
  },
  {
    id: '8',
    name: 'Siding',
    slug: 'siding',
    image: '/images/material/siding.png',
    count: 7
  }
]);
</script>

<style scoped>
.relative {
  position: relative;
}

.absolute {
  position: absolute;
}
</style>
