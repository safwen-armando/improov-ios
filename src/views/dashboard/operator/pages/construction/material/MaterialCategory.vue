<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-8 pb-10">
    <!-- Tabs -->
    <section class="w-full max-w-4xl">
      <div class="flex border-b border-gray-200">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="px-4 py-2 text-sm font-medium border-b-2 transition-colors"
          :class="
            activeTab === tab.id
              ? 'text-primary-500 border-primary-500 font-semibold'
              : 'text-gray-500 border-transparent hover:text-gray-700'
          "
        >
          {{ tab.name }}
        </button>
      </div>
    </section>

    <!-- Materials List -->
    <section class="w-full max-w-4xl">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <router-link
          role="button"
          v-for="item in currentTabItems"
          :key="item.id"
          :to="item.url"
          class="bg-white rounded-lg p-3 md:p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
        >
          <div class="flex items-center gap-4">
            <!-- Product Image -->
            <div class="size-20 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center flex-shrink-0">
              <img v-if="item.image" :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
              <div v-else class="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                <FontAwesomeIcon icon="fa-solid fa-box" class="text-gray-400 text-sm" />
              </div>
            </div>

            <!-- Product Details -->
            <div class="flex-1 min-w-0">
              <!-- Product Name -->
              <h3 class="text-xs md:text-sm font-medium text-gray-900 leading-tight mb-4 pr-4">
                {{ item.name }}
              </h3>

              <!-- Product Info Grid -->
              <div class="max-w-2xl grid grid-cols-1 gap-x-8 gap-y-2 text-xxs">
                <!-- Units Needed -->
                <div class="flex items-center justify-between gap-2">
                  <span>Units Needed</span>
                  <span>{{ item.unitsNeeded }}</span>
                </div>

                <!-- Estimated Total Price -->
                <div class="flex items-center justify-between gap-2">
                  <span>Estimated Total Price</span>
                  <span>${{ item.totalPrice }}</span>
                </div>
              </div>
            </div>
          </div>
        </router-link>

        <!-- Empty State -->
        <div v-if="currentTabItems.length === 0" class="text-center py-12">
          <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FontAwesomeIcon icon="fa-solid fa-box" class="text-gray-400 text-xl" />
          </div>
          <h3 class="text-sm font-medium text-gray-800 mb-2">No items found</h3>
          <p class="text-xs text-gray-500">No materials found for this category.</p>
        </div>
      </div>
    </section>
  </div>

  <!-- Edit Quantity Modal -->
  <Modal
    modal-class="max-w-lg mx-auto"
    no-gutters
    :show="showEditModal"
    @on:close="showEditModal = false"
    :is-closable="false"
    title="Edit Quantity"
  >
    <template #title>
      <div class="w-full p-2 md:p-5 bg-gray-50 rounded-t-xl flex justify-between items-start">
        <div class="space-y-1">
          <h2 class="font-semibold">Edit Quantity</h2>
          <p class="text-sm text-gray-500">{{ editingItem?.name }}</p>
        </div>

        <button
          @click="showEditModal = false"
          class="text-gray-500 hover:text-gray-700 bg-white rounded-full p-1 size-6 flex justify-center items-center"
        >
          <FontAwesomeIcon icon="fa-light fa-xmark" class="size-4" />
        </button>
      </div>
    </template>

    <div class="space-y-4 p-3 md:p-5">
      <form class="w-full space-y-4" @submit.prevent="saveQuantity">
        <div class="space-y-1">
          <label for="quantity" class="text-sm text-gray-500">Units Needed</label>
          <Input
            id="quantity"
            class="border"
            v-model.number="editingQuantity"
            type="number"
            min="0"
            step="1"
            required
          />
        </div>

        <div class="w-full flex justify-end pt-6">
          <Button type="submit" size="md" class="text-sm px-4" primary>Update Quantity</Button>
        </div>
      </form>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import Button from '@/components/Form/Button.vue';
import Input from '@/components/Form/Input.vue';
import Modal from '@/components/Modal.vue';

interface MaterialItem {
  id: string;
  name: string;
  image?: string;
  unitsNeeded: number;
  unitPrice: number;
  totalPrice: string;
  category: string;
  subcategory: 'rough-in' | 'finish';
  url: string;
}

interface Tab {
  id: 'rough-in' | 'finish';
  name: string;
}

const route = useRoute();
const categoryName = ref('');
const activeTab = ref<'rough-in' | 'finish'>('rough-in');
const showEditModal = ref(false);
const editingItem = ref<MaterialItem | null>(null);
const editingQuantity = ref(0);

const tabs: Tab[] = [
  { id: 'rough-in', name: 'Rough In' },
  { id: 'finish', name: 'Finish' }
];

const materials = ref<MaterialItem[]>([
  {
    id: '1',
    name: 'Southwire 250 Ft. 12 AWG 2-Conductor UFW/G Electrical Wire',
    unitsNeeded: 2,
    unitPrice: 182.18,
    totalPrice: '364.36',
    category: 'demo',
    subcategory: 'rough-in',
    image: '/images/material/1.png',
    url: '#'
  },
  {
    id: '2',
    name: 'Southwire 4 In. x 4 In. x 4 In. PVC Junction Box',
    unitsNeeded: 6,
    unitPrice: 10.04,
    totalPrice: '60.24',
    category: 'demo',
    subcategory: 'rough-in',
    image: '/images/material/2.png',
    url: '#'
  },
  {
    id: '3',
    name: 'Ideal Wing-Nut Large Blue Copper to Copper Wire Connector (25-Pack)',
    unitsNeeded: 1,
    unitPrice: 4.98,
    totalPrice: '4.98',
    category: 'demo',
    subcategory: 'rough-in',
    image: '/images/material/3.png',
    url: '#'
  },
  {
    id: '4',
    name: 'GFCI Outlet Receptacle 20 Amp 125V with LED Indicator',
    unitsNeeded: 4,
    unitPrice: 18.99,
    totalPrice: '75.96',
    category: 'demo',
    subcategory: 'rough-in',
    image: '/images/material/4.png',
    url: '#'
  },
  {
    id: '5',
    name: 'LED Ceiling Light Fixture - Modern 15W Flush Mount',
    unitsNeeded: 6,
    unitPrice: 45.99,
    totalPrice: '275.94',
    category: 'demo',
    subcategory: 'finish',
    image: '/images/material/5.png',
    url: '#'
  },
  {
    id: '6',
    name: 'Duplex Outlet Receptacle 15 Amp 125V - Ivory',
    unitsNeeded: 8,
    unitPrice: 4.99,
    totalPrice: '39.92',
    category: 'demo',
    subcategory: 'finish',
    image: '/images/material/6.png',
    url: '#'
  },
  {
    id: '7',
    name: 'Single Pole Light Switch 15 Amp 120V - White',
    unitsNeeded: 10,
    unitPrice: 2.99,
    totalPrice: '29.90',
    category: 'demo',
    subcategory: 'finish',
    image: '/images/material/7.png',
    url: '#'
  },
  {
    id: '8',
    name: 'Decorative Wall Switch Plate Cover - White',
    unitsNeeded: 12,
    unitPrice: 3.99,
    totalPrice: '47.88',
    category: 'demo',
    subcategory: 'finish',
    image: '/images/material/8.png',
    url: '#'
  }
]);

const currentTabItems = computed(() => {
  return materials.value.filter((item) => item.subcategory === activeTab.value);
});

const saveQuantity = () => {
  if (editingItem.value) {
    editingItem.value.unitsNeeded = editingQuantity.value;
    editingItem.value.totalPrice = (editingQuantity.value * editingItem.value.unitPrice).toFixed(2);
  }
  showEditModal.value = false;
  editingItem.value = null;
};

const normalizeCategoryName = (category: string) => {
  const categoryMap: Record<string, string> = {
    'electrical': 'electrical',
    'electrical-supplies': 'electrical',
    'plumbing': 'plumbing',
    'plumbing-supplies': 'plumbing',
    'flooring': 'flooring',
    'flooring-supplies': 'flooring',
    'hvac': 'electrical',
    'hvac-supplies': 'electrical',
    'framing': 'electrical',
    'framing-supplies': 'electrical'
  };
  return categoryMap[category?.toLowerCase()] || 'electrical';
};

onMounted(() => {
  const category = route.params.category as string;
  categoryName.value = normalizeCategoryName(category);
});
</script>

<style scoped></style>
