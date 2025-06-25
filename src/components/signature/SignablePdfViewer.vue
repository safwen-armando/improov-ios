<script setup lang="ts">
import { usePDF, VuePDF } from '@tato30/vue-pdf';
import { computed, type Ref, ref, watch, nextTick } from 'vue';
import Overlay from '@/components/Overlay.vue';
import type { PDFSrc } from '@tato30/vue-pdf/src/components/types.ts';
import { serviceUrl } from '@/helpers/uri.ts';
import { e } from '@/models/lang.ts';
import Button from '@/components/Form/Button.vue';
import Loading from '@/components/Loading.vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

type SignaturePosition = {
  x: number;
  y: number;
  width: number;
  height: number;
  type: string;
  page: number;
};

type InitialsPosition = {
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
  (e: 'on:openSignatureModal', callback: (signature: string) => void, positionIdx: number): void;
  (e: 'on:openInitialsModal', callback: (initials: string) => void, positionIdx: number): void;
  (e: 'on:initialsUpdated', initials: string): void;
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
  refreshToken?: number;
  signaturePosition?: SignaturePosition[];
  initialsPosition?: InitialsPosition[];
  debug?: boolean;
  signatureVal?: string;
  initialsVal?: string;
  name?: string;
  showTimestamp?: boolean;
}>();

const page = ref<number>(1);
const busy = ref<boolean>(false);
// @ts-ignore
const pdfs = ref<{ pdf: Ref<PDFDocumentLoadingTask>; pages: Ref<number> }[]>([]);
const loadings = ref<Record<number, boolean>>({});
const isLoading = computed<boolean>(() => Object.values(loadings.value).includes(true));
const signature = ref<string>(props.signatureVal || '');
// Track which positions have been signed by their index
const signedPositions = ref<Record<number, { signed: boolean; signature: string; timestamp?: string }>>({});
const signaturePositions = computed(() => props.signaturePosition || []);

const initials = ref<string>(props.initialsVal || localStorage.getItem('userInitials') || '');

const signedInitialsPositions = ref<Record<number, { signed: boolean; initials: string; timestamp?: string }>>({});
const initialsPositions = ref(props.initialsPosition || []);

watch(
  () => props.signatureVal,
  (newValue) => {
    if (newValue) {
      signature.value = newValue;
    }
  },
  { immediate: true }
);

watch(
  () => props.initialsVal,
  (newValue) => {
    if (newValue) {
      initials.value = newValue;
      localStorage.setItem('userInitials', newValue);
    }
  },
  { immediate: true }
);

if (props.src !== undefined) {
  init();
}

watch(
  () => props.refreshToken,
  () => {
    pdfs.value = [];
    init();
  }
);

function init() {
  const sources = Array.isArray(props.src) ? props.src : [props.src];
  sources.forEach((source) => addNewSource(source as string, props.raw));
}

function move(forward: boolean) {
  page.value += forward ? 1 : -1;
  window.scrollTo(0, 0);
}

function addNewSource(source: string, isRaw: boolean = false): void {
  const index = pdfs.value.length;
  const { pdf, pages, info } = usePDF(isRaw ? source : serviceUrl(`/stream-document/${source}`));
  loadings.value[index] = true;
  watch(pdf, (newPdf) => {
    if (newPdf) {
      loadings.value[index] = false;
    }
  });

  // @ts-ignore
  pdfs.value.push({ pdf, pages, info });
}

function confirm() {
  if (hasUnsignedPositions.value) {
    goToNextSignatureOrInitial();
  } else {
    busy.value = props.busyOnConfirm !== false;
    emit('on:confirm');
  }
}

function additionalButtonAction() {
  busy.value = true;
  emit('on:additionalButtonAction');
}

function openSignatureModal(positionIdx: number) {
  const opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  if (signature.value) {
    signedPositions.value[positionIdx] = {
      signed: true,
      signature: signature.value,
      timestamp: new Date().toLocaleDateString('en-US', opts)
    };
  } else {
    emit(
      'on:openSignatureModal',
      (newSignature: string) => {
        signedPositions.value[positionIdx] = {
          signed: true,
          signature: newSignature,
          timestamp: new Date().toLocaleDateString('en-US', opts)
        };

        signature.value = newSignature;
      },
      positionIdx
    );
  }
}

function openInitialsModal(positionIdx: number) {
  const savedInitials = localStorage.getItem('userInitials') || props.initialsVal;

  if (savedInitials) {
    initials.value = savedInitials;
    signedInitialsPositions.value[positionIdx] = {
      signed: true,
      initials: savedInitials,
      timestamp: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };
  } else {
    emit(
      'on:openInitialsModal',
      (newInitials: string) => {
        signedInitialsPositions.value[positionIdx] = {
          signed: true,
          initials: newInitials,
          timestamp: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        };

        initials.value = newInitials;
        localStorage.setItem('userInitials', newInitials);
        emit('on:initialsUpdated', newInitials);

        initialsPositions.value.forEach((position, idx) => {
          if (idx !== positionIdx && !isInitialsPositionSigned(idx)) {
            signedInitialsPositions.value[idx] = {
              signed: true,
              initials: newInitials,
              timestamp: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
            };
          }
        });
      },
      positionIdx
    );
  }
}

function isPositionOnCurrentPage(position: SignaturePosition) {
  return position.page === page.value;
}

function isInitialsPositionOnCurrentPage(position: InitialsPosition) {
  return position.page === page.value;
}

function defaultPosition(pos: SignaturePosition | InitialsPosition) {
  return {
    left: `${pos.x}px`,
    top: `${pos.y * 1.116}px`,
    fontSize: `${Math.min(fitFontSize('CLICK HERE TO SIGN ', pos.width) - 4, 16)}px`,
    pointerEvents: 'all' as const
  };
}

function getAdjustedDimensions(pos: SignaturePosition | InitialsPosition) {
  const widthPadding = Math.max(10, pos.width * 0.1);
  const heightPadding = Math.max(15, pos.height * 0.2);

  return {
    width: pos.width + widthPadding,
    height: pos.height + heightPadding
  };
}

function fitFontSize(text: string, maxWidth: number, initialSize: number = 100): number {
  const ctx = document.createElement('canvas').getContext('2d') as CanvasRenderingContext2D;
  ctx.font = `${initialSize}px ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"`;
  const measured = ctx.measureText(text).width;
  const scale = maxWidth / measured;

  return initialSize * scale;
}

function isInitialBoxTooSmall(pos: InitialsPosition): boolean {
  const adjustedDimensions = getAdjustedDimensions(pos);
  const availableWidth = adjustedDimensions.width - 40;

  const fontSize = fitFontSize('CLICK TO INITIAL', availableWidth);
  return fontSize < 10;
}

function getInitialTextFontSize(pos: InitialsPosition): string {
  const adjustedDimensions = getAdjustedDimensions(pos);

  if (isInitialBoxTooSmall(pos)) {
    const availableWidth = adjustedDimensions.width - 20;
    const fontSize = Math.max(12, Math.min(fitFontSize('Initial', availableWidth), 20));
    return `${fontSize}px`;
  } else {
    return `${Math.min(fitFontSize('CLICK TO INITIAL ', adjustedDimensions.width) - 4, 16)}px`;
  }
}

function goToNextSignatureOrInitial() {
  const allPositions = [
    ...signaturePositions.value.map((pos, idx) => ({
      ...pos,
      type: 'signature' as const,
      index: idx,
      isSigned: isPositionSigned(idx)
    })),
    ...initialsPositions.value.map((pos, idx) => ({
      ...pos,
      type: 'initial' as const,
      index: idx,
      isSigned: isInitialsPositionSigned(idx)
    }))
  ];

  allPositions.sort((a, b) => {
    if (a.page !== b.page) return a.page - b.page;
    return a.y - b.y;
  });

  const currentPageUnsigned = allPositions.filter((pos) => pos.page === page.value && !pos.isSigned);

  if (currentPageUnsigned.length > 0) {
    scrollToElement(currentPageUnsigned[0]);
    return;
  }

  let nextPosition = allPositions.find((pos) => pos.page > page.value && !pos.isSigned);

  if (!nextPosition) {
    nextPosition = allPositions.find((pos) => !pos.isSigned);
  }

  if (!nextPosition && allPositions.length > 0) {
    nextPosition = allPositions[0];
  }

  if (nextPosition) {
    page.value = nextPosition.page;
    nextTick(() => {
      setTimeout(() => {
        scrollToElement(nextPosition!);
      }, 800);
    });
  }
}

function scrollToElement(position: { x: number; y: number; type: string }) {
  nextTick(() => {
    setTimeout(() => {
      const allElements = document.querySelectorAll('.signature-area');
      let closestElement: Element | null = null;
      let minDistance = Infinity;

      Array.from(allElements).forEach((element) => {
        const rect = element.getBoundingClientRect();
        const elementCenterX = rect.left + rect.width / 2;
        const elementCenterY = rect.top + rect.height / 2;
        const targetX = position.x * 1.1 + 50;
        const targetY = position.y * 1.116 + 25;

        const distance = Math.sqrt(Math.pow(elementCenterX - targetX, 2) + Math.pow(elementCenterY - targetY, 2));

        if (distance < minDistance) {
          minDistance = distance;
          closestElement = element;
        }
      });

      if (closestElement) {
        (closestElement as HTMLElement).scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'center'
        });
      } else if (allElements.length > 0) {
        (allElements[0] as HTMLElement).scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }
    }, 200);
  });
}

const remainingPositionsCount = computed(() => {
  const unsignedSignatures = signaturePositions.value.filter((pos, idx) => !isPositionSigned(idx)).length;
  const unsignedInitials = initialsPositions.value.filter((pos, idx) => !isInitialsPositionSigned(idx)).length;
  return unsignedSignatures + unsignedInitials;
});

const allPositionsCompleted = computed(() => {
  return (
    remainingPositionsCount.value === 0 && (signaturePositions.value.length > 0 || initialsPositions.value.length > 0)
  );
});

const buttonText = computed(() => {
  if (allPositionsCompleted.value) {
    return 'All Done';
  }
  return `Jump to Next Signature (${remainingPositionsCount.value})`;
});

function isPositionSigned(positionIdx: number): boolean {
  return signedPositions.value[positionIdx]?.signed || false;
}

function getSignatureForPosition(positionIdx: number): string {
  return signedPositions.value[positionIdx]?.signature || '';
}

function isInitialsPositionSigned(positionIdx: number): boolean {
  return signedInitialsPositions.value[positionIdx]?.signed || false;
}

function getInitialsForPosition(positionIdx: number): string {
  return signedInitialsPositions.value[positionIdx]?.initials || '';
}

function forceOpenSignatureModal(positionIdx: number) {
  const oldSignature = signature.value;

  emit(
    'on:openSignatureModal',
    (newSignature: string) => {
      // Update the current position
      const currentTimestamp = signedPositions.value[positionIdx]?.timestamp || new Date().toLocaleDateString();
      signedPositions.value[positionIdx] = {
        signed: true,
        signature: newSignature,
        timestamp: currentTimestamp
      };

      // Update all other positions that have the same signature
      if (oldSignature) {
        Object.keys(signedPositions.value).forEach((key) => {
          const idx = parseInt(key);
          if (
            idx !== positionIdx &&
            signedPositions.value[idx]?.signed &&
            signedPositions.value[idx].signature === oldSignature
          ) {
            const timestamp = signedPositions.value[idx].timestamp;
            signedPositions.value[idx].signature = newSignature;
            signedPositions.value[idx].timestamp = timestamp;
          }
        });
      }

      signature.value = newSignature;
    },
    positionIdx
  );
}

const hasUnsignedPositions = computed(() => {
  // Check if any position in the document is unsigned
  const hasUnsignedSignatures = signaturePositions.value.some((position) => {
    const positionIdx = signaturePositions.value.indexOf(position);
    return !isPositionSigned(positionIdx);
  });

  const hasUnsignedInitials = initialsPositions.value.some((position) => {
    const positionIdx = initialsPositions.value.indexOf(position);
    return !isInitialsPositionSigned(positionIdx);
  });

  return hasUnsignedSignatures || hasUnsignedInitials;
});

function forceOpenInitialsModal(positionIdx: number) {
  const oldInitials = initials.value;

  emit(
    'on:openInitialsModal',
    (newInitials: string) => {
      const currentTimestamp = signedInitialsPositions.value[positionIdx]?.timestamp || new Date().toLocaleDateString();
      signedInitialsPositions.value[positionIdx] = {
        signed: true,
        initials: newInitials,
        timestamp: currentTimestamp
      };

      initialsPositions.value.forEach((position, idx) => {
        if (idx !== positionIdx) {
          const existingPosition = signedInitialsPositions.value[idx];
          if (!existingPosition?.signed || (existingPosition?.signed && existingPosition.initials === oldInitials)) {
            const timestamp = existingPosition?.timestamp || new Date().toLocaleDateString();
            signedInitialsPositions.value[idx] = {
              signed: true,
              initials: newInitials,
              timestamp: timestamp
            };
          }
        }
      });

      initials.value = newInitials;
      localStorage.setItem('userInitials', newInitials);
      emit('on:initialsUpdated', newInitials);
    },
    positionIdx
  );
}

defineExpose({ addNewSource });
</script>

<template>
  <Overlay v-if="pdfs.length > 0">
    <div class="bg-white h-screen z-[12] max-w-6xl mx-auto" @click.stop>
      <div class="text-base font-bold w-full left-0 right-0 top-0 flex items-center justify-between">
        <Button
          class="text-center w-full !bg-gray-500 !text-gray-200 py-1.5 cursor-pointer !rounded-none p-0"
          :disabled="busy || isLoading"
          @click="emit('on:cancel')"
        >
          {{ cancelText ?? e('cancel') }}
        </Button>
        <Button
          class="w-full bg-primary-300 py-1.5 cursor-pointer !rounded-none p-0 disabled:cursor-not-allowed"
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

      <div class="h-screen mx-auto overflow-auto relative max-w-6xl" ref="vue-pdf-container">
        <div class="max-w-6xl mx-auto sticky top-4 right-6 z-50 px-4 py-2 flex justify-end">
          <Button
            v-if="isSignable && (signaturePositions.length > 0 || initialsPositions.length > 0)"
            @click="goToNextSignatureOrInitial"
            :disabled="isLoading || allPositionsCompleted"
            :class="
              allPositionsCompleted
                ? '!bg-green-600 hover:!bg-green-700 disabled:!opacity-80'
                : '!bg-blue-600 hover:!bg-blue-700'
            "
            class="text-white font-semibold rounded-md shadow-md transition-colors flex items-center space-x-2 px-5"
          >
            <FontAwesomeIcon :icon="allPositionsCompleted ? ['fal', 'check'] : ['fal', 'signature']" />
            <span>{{ buttonText }}</span>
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
          <div v-else>
            <VuePDF :pdf="pdf" :page="page" fit-parent />
            <!-- Signature placeholders for single page mode -->
            <template v-if="isSignable && signaturePositions.length > 0">
              <div
                v-for="(pos, idx) in signaturePositions"
                :style="defaultPosition(pos)"
                v-show="isPositionOnCurrentPage(pos)"
                :key="idx"
                class="absolute cursor-pointer z-10 transition-all duration-200 signature-area"
              >
                <div
                  role="button"
                  :style="{
                    width: `${getAdjustedDimensions(pos).width}px`,
                    height: `${getAdjustedDimensions(pos).height}px`
                  }"
                  :class="{
                    'border-4 border-dashed border-blue-600 hover:border-blue-400 bg-white/90': !isPositionSigned(idx),
                    'border border-blue-400 bg-white': isPositionSigned(idx)
                  }"
                >
                  <!-- Signature container -->
                  <div
                    v-if="isPositionSigned(idx)"
                    class="w-full h-full flex flex-col items-start justify-center !min-w-fit"
                    @click="openSignatureModal(idx)"
                  >
                    <div class="flex-1 flex items-center justify-center w-full overflow-hidden">
                      <img
                        :src="getSignatureForPosition(idx)"
                        class="h-full w-auto object-contain filter"
                        style="max-width: 100%"
                      />
                    </div>
                    <span class="block w-full border-b border-sky-400 py-0.5" />
                    <p
                      v-if="showTimestamp && signedPositions[idx]?.timestamp"
                      class="text-xs text-sky-700 text-center leading-tight p-1 whitespace-nowrap"
                    >
                      <span v-if="name">{{ name }}</span>
                      <span> ({{ signedPositions[idx].timestamp }})</span>
                    </p>
                  </div>

                  <!-- Unsigned state -->
                  <div
                    v-else
                    class="flex flex-col items-center justify-center w-full h-full"
                    @click="openSignatureModal(idx)"
                  >
                    <div class="w-full h-full flex items-center justify-center gap-2 cursor-pointer bg-white/60">
                      <span class="text-blue-600 font-semibold">CLICK HERE TO SIGN</span>
                      <FontAwesomeIcon :icon="['fal', 'pen-fancy']" class="text-blue-600" />
                    </div>
                  </div>
                </div>

                <div
                  v-if="isPositionSigned(idx)"
                  :key="`edit-btn-${idx}`"
                  class="absolute bottom-[-1.9rem]"
                  @click.stop="forceOpenSignatureModal(idx)"
                >
                  <div
                    class="bg-blue-100 hover:bg-blue-200 text-blue-700 text-[9px] px-2 py-0.5 rounded cursor-pointer flex items-center gap-1 shadow-sm"
                  >
                    <FontAwesomeIcon :icon="['fal', 'pencil']" class="text-blue-700" style="font-size: 0.6rem" />
                    <span>Edit Signature</span>
                  </div>
                </div>
              </div>
            </template>

            <!-- Initials placeholders for single page mode -->
            <template v-if="isSignable && initialsPositions.length > 0">
              <div
                v-for="(pos, idx) in initialsPositions"
                :style="defaultPosition(pos)"
                v-show="isInitialsPositionOnCurrentPage(pos)"
                :key="`initials-${idx}`"
                class="absolute cursor-pointer z-10 transition-all duration-200 signature-area"
              >
                <div
                  role="button"
                  :style="{
                    width: `${getAdjustedDimensions(pos).width}px`,
                    height: `${getAdjustedDimensions(pos).height}px`
                  }"
                  :class="{
                    'border-4 border-dashed border-blue-600 hover:border-blue-400 bg-white/90':
                      !isInitialsPositionSigned(idx),
                    'border border-blue-400 bg-white': isInitialsPositionSigned(idx)
                  }"
                >
                  <!-- Initials container -->
                  <div
                    v-if="isInitialsPositionSigned(idx)"
                    class="w-full h-full flex flex-col items-start justify-center !min-w-fit"
                  >
                    <div class="flex-1 flex items-center justify-center max-w-[50px] overflow-hidden mx-auto">
                      <img
                        :src="getInitialsForPosition(idx)"
                        class="h-full w-auto object-contain filter"
                        style="max-width: 100%"
                      />
                    </div>
                    <span class="block w-full border-b border-sky-400 py-px" />
                    <p
                      v-if="showTimestamp && signedInitialsPositions[idx]?.timestamp"
                      class="text-[9px] text-sky-700 text-center leading-tight p-1 whitespace-nowrap"
                    >
                      <span v-if="name">{{ name }}</span>
                      <span> ({{ signedInitialsPositions[idx].timestamp }})</span>
                    </p>
                  </div>

                  <!-- Unsigned state -->
                  <div
                    v-else
                    class="flex flex-col items-center justify-center w-full h-full"
                    @click="openInitialsModal(idx)"
                  >
                    <div class="w-full h-full flex items-center justify-center gap-2 cursor-pointer bg-white/60">
                      <span class="text-blue-600 font-semibold" :style="{ fontSize: getInitialTextFontSize(pos) }">
                        {{ isInitialBoxTooSmall(pos) ? 'Initial' : 'CLICK TO INITIAL' }}
                      </span>
                      <FontAwesomeIcon
                        v-if="!isInitialBoxTooSmall(pos)"
                        :icon="['fal', 'pen-fancy']"
                        class="text-blue-600"
                      />
                    </div>
                  </div>
                </div>

                <div
                  v-if="isInitialsPositionSigned(idx)"
                  :key="`edit-initials-btn-${idx}`"
                  class="absolute bottom-[-1.9rem]"
                  @click.stop="forceOpenInitialsModal(idx)"
                >
                  <div
                    class="bg-blue-100 hover:bg-blue-200 text-blue-700 text-[9px] px-2 py-0.5 rounded cursor-pointer flex items-center gap-1 shadow-sm"
                  >
                    <FontAwesomeIcon :icon="['fal', 'pencil']" class="text-blue-700" style="font-size: 0.6rem" />
                    <span>Edit Initials</span>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
      <div
        v-if="!showAllPages && pdfs.length > 0"
        class="absolute text-base w-full left-0 right-0 bottom-0 flex items-center justify-between pt-10"
      >
        <div
          @click="move(false)"
          :class="{ 'opacity-40 pointer-events-none': page === 1 || isLoading }"
          class="text-center w-full cursor-pointer"
        >
          <FontAwesomeIcon :icon="['fal', 'circle-arrow-left']" class="size-7" />
        </div>
        <div class="w-[12rem] text-center py-2">{{ page }} / {{ pdfs[0].pages }}</div>
        <div
          @click="move(true)"
          :class="{ 'opacity-40 pointer-events-none': page === pdfs[0].pages || isLoading }"
          class="text-center w-full cursor-pointer"
        >
          <FontAwesomeIcon :icon="['fal', 'circle-arrow-right']" class="size-7" />
        </div>
      </div>
    </div>
  </Overlay>
</template>
