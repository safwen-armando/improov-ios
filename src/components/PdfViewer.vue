<script setup lang="ts">
import { usePDF, VuePDF } from '@tato30/vue-pdf';
import { computed, type Ref, ref, watch } from 'vue';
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
  src?: PDFSrc | PDFSrc[];
  cancelText?: string;
  confirmText?: string;
  additionalButtonText?: string;
  showAllPages?: boolean;
  raw?: boolean;
  busyOnConfirm?: boolean;
}>();

const page = ref<number>(1);
const busy = ref<boolean>(false);
// @ts-ignore
const pdfs = ref<{ pdf: Ref<PDFDocumentLoadingTask>; pages: Ref<number> }[]>([]);
const loadings = ref<Record<number, boolean>>({});
const isLoading = computed<boolean>(() => Object.values(loadings.value).includes(true));

if (props.src !== undefined) {
  const sources = Array.isArray(props.src) ? props.src : [props.src];
  sources.forEach((source) => addNewSource(source as string, props.raw));
}

function move(forward: boolean) {
  page.value += forward ? 1 : -1;
}

function addNewSource(source: string, isRaw: boolean = false): void {
  const index = pdfs.value.length;
  const { pdf, pages } = usePDF(isRaw ? source : serviceUrl(`/stream-document/${source}`));
  loadings.value[index] = true;
  watch(pdf, (newPdf) => {
    if (newPdf) {
      loadings.value[index] = false;
    }
  });

  pdfs.value.push({ pdf, pages: pages.value });
}

function confirm() {
  busy.value = props.busyOnConfirm !== false;
  emit('on:confirm');
}
function additionalButtonAction() {
  busy.value = true;
  emit('on:additionalButtonAction');
}

defineExpose({ addNewSource });
</script>

<template>
  <Overlay v-if="pdfs.length > 0">
    <div class="bg-white h-screen z-[12]" @click.stop>
      <div class="text-base font-bold w-full left-0 right-0 top-0 flex items-center justify-between">
        <Button
          class="text-center w-full !bg-gray-500 !text-gray-200 py-1.5 cursor-pointer !rounded-none p-0"
          :disabled="busy || isLoading"
          @click="emit('on:cancel')"
        >
          {{ cancelText ?? e('cancel') }}
        </Button>
        <Button
          class="w-full bg-primary-300 py-1.5 cursor-pointer !rounded-none p-0"
          :loading="busy"
          :disabled="isLoading"
          @click="confirm"
        >
          {{ confirmText ?? e('continue') }}
        </Button>
        <Button
          v-if="additionalButtonText"
          class="w-full bg-red-700 text-white py-1.5 cursor-pointer !rounded-none p-0"
          :loading="busy"
          :disabled="isLoading"
          @click="additionalButtonAction"
        >
          {{ additionalButtonText ?? e('continue') }}
        </Button>
      </div>
      <div class="h-screen mx-auto overflow-auto relative">
        <div
          v-for="({ pdf, pages }, i) in pdfs"
          :key="i"
          :class="{ 'mb-10 shadow-lg border-2 mx-2 lg:mx-20': pdfs.length > 1 }"
        >
          <div v-if="loadings[i]" class="absolute inset-0 flex items-center justify-center">
            <Loading />
          </div>
          <template v-else-if="showAllPages">
            <div v-for="p in pages" :key="p" class="border-b">
              <VuePDF :pdf="pdf" :page="p" fit-parent />
            </div>
          </template>
          <VuePDF v-else :pdf="pdf" :page="page" fit-parent />
        </div>
      </div>
      <div
        v-if="!showAllPages && pdfs.length > 0"
        class="absolute text-base w-full left-0 right-0 bottom-0 flex items-center justify-between"
      >
        <div
          @click="move(false)"
          :class="{ disabled: page === 1 || isLoading }"
          class="text-center w-full cursor-pointer"
        >
          <FontAwesomeIcon icon="fa-light fa-circle-arrow-left" class="size-7" />
        </div>
        <div class="w-[12rem] text-center py-2">{{ page }} / {{ pdfs[0].pages }}</div>
        <div
          @click="move(true)"
          :class="{ disabled: page === pdfs[0].pages || isLoading }"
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
