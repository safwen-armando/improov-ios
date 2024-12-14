<template>
  <div class="relative">
    <div @click.prevent="isShowGallery = images.length > 0" class="relative cursor-pointer">
      <NoImage v-if="images.length === 0" class="!h-[10rem] sm:!h-[15rem]" />
      <div v-else class="grid grid-rows-2 grid-flow-col gap-1 sm:gap-2.5 h-[10rem] sm:h-[15rem]">
        <img
          v-for="i in 3"
          :key="i"
          :src="images[i]"
          :class="{ 'row-span-2 col-span-2': i === 1, 'col-span-1': i !== 1 }"
          class="w-full h-full"
          alt="img"
        />
      </div>
      <div class="p-2 rounded flex gap-1 bg-white absolute right-2 bottom-2 items-center">
        <FontAwesomeIcon icon="fa-regular fa-image" class="text-black w-3 h-3 sm:w-4 sm:h-4" />
        <div class="text-black text-xs sm:text-sm">{{ images.length }} Photos</div>
      </div>
    </div>
    <div v-if="address" class="mt-3 text-sm sm:text-base font-semibold">
      <FontAwesomeIcon icon="fa-light fa-location-dot" class="text-primary-800" />
      <span class="ps-2">{{ address.replace(', USA', '') }}</span>
    </div>
    <div v-else-if="priceLabel && price">
      <div class="mt-3 text-sm sm:text-base">{{ priceLabel }}</div>
      <div :class="priceClass" class="mt-1 text-black text-xl sm:text-2xl font-bold flex gap-x-1 items-center">
        <span class="leading-none">{{ moneyFormat(price) }}</span>
        <button @click="showBreakdown = true" class="text-xs text-primary-500 border-none">
          {{ e('show-breakdown') }}
        </button>
      </div>
    </div>
    <div class="flex flex-wrap border-b py-2">
      <slot name="attributes">
        <template v-for="(attribute, i) in attributes" :key="i">
          <div class="text-sm sm:text-base">
            <div v-if="i === 0" class="me-3" v-html="attribute" />
            <BulletText v-else :text="attribute" class="me-3" />
          </div>
        </template>
      </slot>
    </div>
    <slot></slot>
    <div class="relative">
      <div v-if="showActions" class="flex gap-4 border-t py-2 w-full">
        <slot name="footer">
          <Button :disabled="isBusy" @click="emit('on:decline')" red is-outline class="w-1/2 bg-white !rounded-full">
            {{ e('not-interested') }}
          </Button>
          <Button :loading="isBusy" @click="emit('on:accept')" class="w-1/2 !rounded-full">{{ btnAcceptText }}</Button>
        </slot>
      </div>
    </div>
  </div>

  <Modal :show="showBreakdown" :title="e('revenue-breakdown')" @on:close="showBreakdown = false">
    <BudgetBreakdown :invoiceables="revenue" bordered rounded />
  </Modal>

  <Modal :show="isShowGallery" title="Photo Gallery" @on:close="isShowGallery = false">
    <Gallery :images="images" />
  </Modal>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Modal from '@/components/Modal.vue';
import BulletText from '@/components/BulletText.vue';
import Button from '@/components/Form/Button.vue';
import Gallery from '@/views/dashboard/components/property/Gallery.vue';
import { moneyFormat } from '@/helpers/money';
import NoImage from '@/views/dashboard/components/NoImage.vue';
import type { ILabor } from '@/models/invoice.ts';
import BudgetBreakdown from '@/views/dashboard/components/BudgetBreakdown.vue';
import { e } from '@/models/lang.ts';

const emit = defineEmits<{
  (e: 'on:decline'): void;
  (e: 'on:accept'): void;
}>();

withDefaults(
  defineProps<{
    images: string[];
    priceLabel?: string | null;
    revenue?: ILabor[];
    price?: number | null;
    address?: string;
    priceClass?: string | object;
    location?: string;
    isBusy?: boolean;
    attributes: string[];
    btnAcceptText?: string;
    showActions?: boolean;
  }>(),
  {
    priceLabel: 'Purchase Price',
    btnAcceptText: 'Accept',
    showActions: true
  }
);
const isShowGallery = ref<boolean>(false);
const showBreakdown = ref<boolean>(false);
</script>
