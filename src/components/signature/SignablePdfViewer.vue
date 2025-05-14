<script setup lang="ts">
import { usePDF, VuePDF } from '@tato30/vue-pdf';
import { computed, type Ref, ref, watch, nextTick } from 'vue';
import Overlay from '@/components/Overlay.vue';
import type { PDFSrc } from '@tato30/vue-pdf/src/components/types.ts';
import { serviceUrl } from '@/helpers/uri.ts';
import { e } from '@/models/lang.ts';
import Button from '@/components/Form/Button.vue';
import Loading from '@/components/Loading.vue';

type SignaturePosition = {
  x: number;
  y: number;
  width: number;
  height: number;
  type: string;
  page: number;
};

const emit = defineEmits<{
  (e: 'on:confirm'): void;
  (e: 'on:cancel'): void;
  (e: 'on:additionalButtonAction'): void;
  (e: 'on:openSignatureModal', callback: (signature: string) => void): void;
}>();

const props = defineProps<{
  src?: PDFSrc | PDFSrc[];
  cancelText?: string;
  confirmText?: string;
  additionalButtonText?: string;
  showAllPages?: boolean;
  raw?: boolean;
  busyOnConfirm?: boolean;
  isSignable?: boolean;
  signaturePosition?: SignaturePosition[];
  debug?: boolean;
  signatureVal?: string;
}>();

const page = ref<number>(1);
const busy = ref<boolean>(false);
// @ts-ignore
const pdfs = ref<{ pdf: Ref<PDFDocumentLoadingTask>; pages: Ref<number> }[]>([]);
const loadings = ref<Record<number, boolean>>({});
const isLoading = computed<boolean>(() => Object.values(loadings.value).includes(true));
const signature = ref<string>(props.signatureVal || '');
const hasSignature = computed(() => Boolean(signature.value));
const signaturePositions = computed(() => props.signaturePosition || []);
const pdfContainerRef = ref<HTMLElement | null>(null);

watch(
  () => props.signatureVal,
  (newValue) => {
    if (newValue) {
      signature.value = newValue;
    }
  }
);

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

  // @ts-ignore
  pdfs.value.push({ pdf, pages });
}

function confirm() {
  busy.value = props.busyOnConfirm !== false;
  emit('on:confirm');
}

function additionalButtonAction() {
  busy.value = true;
  emit('on:additionalButtonAction');
}

function openSignatureModal() {
  emit('on:openSignatureModal', (newSignature: string) => {
    signature.value = newSignature;
  });
}

function isPositionOnCurrentPage(position: SignaturePosition) {
  return position.page === page.value;
}

function defaultPosition(pos: SignaturePosition) {
  return {
    left: `${pos.x * 1.1}px`,
    top: `${pos.y * 1.125}px`,
    width: `${pos.width + 120}px`,
    height: `${pos.height}px`
  };
}

function goToSignaturePage() {
  const firstSignaturePage = signaturePositions.value.find((pos) => pos.page)?.page;
  if (firstSignaturePage) {
    page.value = firstSignaturePage;

    // After page change, scroll the first signature element into view
    nextTick(() => {
      // Small delay to ensure page is fully rendered
      setTimeout(() => {
        const signatureElement = document.querySelector('.signature-area');
        if (signatureElement) {
          signatureElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    });
  }
}

// check if current page has a signature
const hasSignatureOnCurrentPage = computed(() => {
  return signaturePositions.value.some((position) => isPositionOnCurrentPage(position));
});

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

      <div class="h-screen mx-auto overflow-auto relative max-w-6xl" ref="pdfContainerRef">
        <div class="max-w-6xl mx-auto fixed top-16 right-6 z-50 px-4 py-2 flex justify-end">
          <Button
            v-if="isSignable && signaturePositions.length > 0 && !hasSignatureOnCurrentPage"
            @click="goToSignaturePage"
            :disabled="isLoading"
            class="!bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <FontAwesomeIcon icon="fa-light fa-signature" />
            <span>Jump to signature</span>
          </Button>
        </div>

        <div
          v-for="({ pdf }, i) in pdfs"
          :key="i"
          :class="{ 'mb-10 shadow-lg border-2 mx-2 lg:mx-20': pdfs.length > 1 }"
          class="relative"
        >
          <div v-if="loadings[i]" class="absolute inset-0 flex items-center justify-center">
            <Loading />
          </div>
          <template v-else>
            <VuePDF :pdf="pdf" :page="page" fit-parent />
            <!-- Signature placeholders for single page mode -->
            <template v-if="isSignable && signaturePositions.length > 0">
              <div
                role="button"
                v-for="(pos, idx) in signaturePositions"
                :key="idx"
                v-show="isPositionOnCurrentPage(pos)"
                class="absolute cursor-pointer border-4 border-dashed border-blue-600 flex flex-col items-center justify-center signature-area bg-white/90 z-10"
                :class="{ '!bg-white': hasSignature }"
                :style="{
                  ...defaultPosition(pos),
                  pointerEvents: 'all'
                }"
                @click="openSignatureModal"
              >
                <div v-if="hasSignature" class="w-full h-full flex flex-col items-center justify-center">
                  <img
                    :src="signature"
                    class="max-w-[95%] max-h-[80%] w-auto h-auto"
                    style="min-width: 200px; min-height: 60px"
                  />
                  <span class="text-sm text-blue-800 font-medium mt-1 bg-white px-2 py-0.5 rounded">Click to edit</span>
                </div>
                <span v-else class="text-sm text-blue-800 font-medium px-2 py-1"> Click to sign </span>
              </div>
            </template>
          </template>
        </div>
      </div>
      <div
        v-if="!showAllPages && pdfs.length > 0"
        class="absolute text-base w-full left-0 right-0 bottom-0 flex items-center justify-between pt-10"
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

.signature-area {
  @apply transition-all duration-200;

  &:hover {
    @apply border-blue-300;
  }
}

.edit-text {
  @apply bg-white px-2 py-0.5 rounded shadow-sm;
}
</style>
