<script setup lang="ts">
import { usePDF, VuePDF } from '@tato30/vue-pdf';
import { ref, watch } from 'vue';
import Overlay from '@/components/Overlay.vue';
import type { PDFSrc } from '@tato30/vue-pdf/src/components/types.ts';
import { serviceUrl } from '@/helpers/uri.ts';
import { e } from '@/models/lang.ts';
import Button from '@/components/Form/Button.vue';
import Loading from '@/components/Loading.vue';

const emit = defineEmits<{
  (e: 'on:confirm'): void;
  (e: 'on:cancel'): void;
  (e: 'on:additionalButtonAction'): void;
}>();

const props = defineProps<{
  src: PDFSrc;
  cancelText?: string;
  confirmText?: string;
  additionalButtonText?: string;
  raw?: boolean;
}>();

const page = ref<number>(1);
const busy = ref<boolean>(false);
const loading = ref<boolean>(true);
const { pdf, pages } = usePDF(props.raw ? props.src : serviceUrl(`/stream-document/${props.src}`));

watch(pdf, (newPdf) => {
  if (newPdf) {
    loading.value = false;
  }
});

function move(forward: boolean) {
  page.value += forward ? 1 : -1;
}

function confirm() {
  busy.value = true;
  emit('on:confirm');
}
function additionalButtonAction() {
  busy.value = true;
  emit('on:additionalButtonAction');
}

const scale = ref(1.5)
</script>

<template>
  <Overlay>
    <div class="bg-white h-screen z-[12]" @click.stop>
      <div class="text-base font-bold w-full left-0 right-0 top-0 flex items-center justify-between">
        <Button
          class="text-center w-full !bg-gray-500 !text-gray-200 py-1.5 cursor-pointer !rounded-none p-0"
          :disabled="busy || loading"
          @click="emit('on:cancel')"
        >
          {{ cancelText ?? e('cancel') }}
        </Button>
        <Button
          class="w-full bg-primary-300 py-1.5 cursor-pointer !rounded-none p-0"
          :loading="busy"
          :disabled="loading"
          @click="confirm"
        >
          {{ confirmText ?? e('continue') }}
        </Button>
        <Button
          v-if="additionalButtonText"
          class="w-full bg-red-700 text-white py-1.5 cursor-pointer !rounded-none p-0"
          :loading="busy"
          :disabled="loading"
          @click="additionalButtonAction"
        >
          {{ additionalButtonText ?? e('continue') }}
        </Button>
      </div>
      <div class="h-screen mx-auto overflow-auto relative m-auto" style="margin-left: 25%;">
<!--        <div>-->
<!--          <button @click="scale = scale > 0.25 ? scale - 0.25 : scale">-->
<!--            - -->
<!--          </button>-->
<!--          <span>{{ scale * 100 }}%</span>-->
<!--          <button @click="scale = scale < 2 ? scale + 0.25 : scale">-->
<!--            +-->
<!--          </button>-->
<!--        </div>-->
        <VuePDF v-if="!loading" :pdf="pdf" :page="page" :scale="scale" />
        <div v-else class="absolute inset-0 flex items-center justify-center">
          <Loading />
        </div>
      </div>
      <div class="absolute text-base w-full left-0 right-0 bottom-0 flex items-center justify-between">
        <div
          @click="move(false)"
          :class="{ disabled: page === 1 || loading }"
          class="text-center w-full cursor-pointer"
        >
          <FontAwesomeIcon icon="fa-light fa-circle-arrow-left" class="size-7" />
        </div>
        <div class="w-[12rem] text-center py-2">{{ page }} / {{ pages }}</div>
        <div
          @click="move(true)"
          :class="{ disabled: page === pages || loading }"
          class="text-center w-full cursor-pointer"
        >
          <FontAwesomeIcon icon="fa-light fa-circle-arrow-right" class="size-7" />
        </div>
      </div>
    </div>
  </Overlay>
</template>

<style scoped lang="scss">
.disabled {
  @apply opacity-40 pointer-events-none;
}

</style>
