<template>
  <div class="pb-4">
    <div class="flex flex-wrap justify-between items-center gap-1 my-3">
      <Button class="px-10" :disabled="undoStack < 2" @click="() => close(2)">Save</Button>
      <span class="p-2 cursor-pointer" @click="() => close(0)">
        <FontAwesomeIcon icon="fa-duotone fa-circle-xmark" class="size-7" />
      </span>
    </div>

    <div class="container relative overflow-hidden">
      <div ref="canvasContainer" />
      <div class="relative">
        <div v-if="activeObj || activeIcon" class="w-full absolute -top-12">
          <div class="rounded-full bg-background mx-auto border w-fit shadow py-2">
            <button
              v-show="activeObj"
              v-for="(value, name) of colors"
              :key="name"
              class="rounded-full border border-gray-300 w-6 h-6 mx-1.5 overflow-hidden"
              :class="{ 'border-primary-800': selectedColor === value }"
              :style="{ backgroundColor: value }"
              @click="selectedColor = value"
              type="button"
            >
              &nbsp;
            </button>
            <div class="inline-block border-s ms-6 ps-2" v-show="activeIcon !== null">
              <button
                v-for="(value, name) of iconNames"
                :key="name"
                class="rounded-full border border-gray-300 w-6 h-6 mx-2 text-center overflow-hidden"
                :class="{ 'border-primary-800': activeIcon === name }"
                @click="activeIcon = name"
                type="button"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 25 25"
                  width="10"
                  height="10"
                  class="block mx-auto"
                >
                  <path :d="value" :data-name="name" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div
          class="border mt-4 rounded sm:rounded-full grid grid-cols-6 grid-flow-col gap-4 controls overflow-hidden bg-gray-200"
        >
          <div @click="revert(false, undoStack < 2)" :class="{ disabled: undoStack < 2 }">
            <FontAwesomeIcon icon="fa-light fa-rotate-left" />
            <span>Undo</span>
          </div>
          <div @click="revert(true, redoStack < 1)" :class="{ disabled: redoStack < 1 }">
            <FontAwesomeIcon icon="fa-light fa-rotate-right" />
            <span>Redo</span>
          </div>
          <div @click="shape('circle')" :class="{ active: selectedTool === 'SHAPE' }">
            <FontAwesomeIcon icon="fa-light fa-circle" class="text-red-500" />
            <span>Draw Circle</span>
          </div>
          <div @click="icon" :class="{ active: activeIcon !== null }">
            <FontAwesomeIcon icon="fa-light fa-arrow-right" class="text-blue-500" />
            <span>Draw Arrow</span>
          </div>
          <div @click="addText" :class="{ active: selectedTool === 'TEXT' }">
            <FontAwesomeIcon icon="fa-light fa-text" class="text-green-500" />
            <span>Add Text</span>
          </div>
          <div @click="draw" :class="{ active: selectedTool === 'FREE_DRAWING' }">
            <FontAwesomeIcon icon="fa-light fa-pencil" class="text-orange-500" />
            <span>Draw</span>
          </div>
        </div>
      </div>
    </div>

    <Modal :show="confirmExitModal" title="You have unsaved changes!" :is-closable="false">
      <div class="p-3 sm:text-base text-sm">
        It looks like you've made edits to the image. If you exit now, all changes will be lost. What would you like to
        do?
      </div>
      <template #footer>
        <div class="grid grid-cols-3 gap-x-3 border-t py-3">
          <Button plain class="border" is-outline @click="confirmExitModal = false">Cancel</Button>
          <Button red is-outline @click="() => close(1)">Discard & Exit</Button>
          <Button is-outline @click="() => close(2)">Save & Exit</Button>
        </div>
      </template>
    </Modal>
  </div>
</template>
<script setup lang="ts">
import ImageEditor from 'tui-image-editor';
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { hexToRGB } from '@/helpers/graphics';
import Modal from '@/components/Modal.vue';
import Button from '@/components/Form/Button.vue';

const emit = defineEmits<{
  (e: 'on:stackChange', count: number): void;
  (e: 'on:save', dataUrl: string, name?: string): void;
  (e: 'on:close'): void;
}>();
const props = defineProps<{
  img: string;
  name?: string;
}>();

const colors = ['#f00000', '#000000', '#ffffff', '#0000FF', '#4B0082', '#008000'];
const canvasContainer = ref<HTMLElement | null>(null);
const undoStack = ref<number>(0);
const activeObj = ref<{ type: string; id: number } | null>(null);
const redoStack = ref<number>(0);
const activeIcon = ref<null | string>(null);
const selectedTool = ref<string | null>(null);
const selectedColor = ref<string>(colors[0]);
const confirmExitModal = ref<boolean>(false);
const iconNames = {
  iconArrowRight: 'm17.5 5.999-.707.707 5.293 5.293H1v1h21.086l-5.294 5.295.707.707L24 12.499l-6.5-6.5z',
  iconArrowLeft: 'M24 12.001H2.914l5.294-5.295-.707-.707L1 12.501l6.5 6.5.707-.707-5.293-5.293H24v-1z',
  iconArrowUp: 'm12.499 1-6.5 6.5.707.707 5.293-5.293V24h1V2.914l5.295 5.294.707-.707L12.499 1z',
  iconArrowDown: 'm18.294 16.793-5.293 5.293V1h-1v21.086l-5.295-5.294-.707.707L12.501 24l6.5-6.5-.707-.707z'
};

let editor: ImageEditor;

watch(undoStack, (value: number) => emit('on:stackChange', value));
watch(selectedColor, (color: string) => {
  const { type, id } = activeObj.value as { type: string; id: number };
  if (type === 'circle') {
    editor.changeShape(id, { stroke: color });
    shape(type);
  } else if (type === 'free-draw') {
    draw();
  } else if (type === 'icon') {
    editor.changeIconColor(id, color);
  } else if (type === 'i-text') {
    editor.changeTextStyle(id, { fill: color });
  }
});

onMounted(() => {
  if (!canvasContainer.value) {
    return;
  }

  editor = new ImageEditor(canvasContainer.value, {
    cssMaxWidth: 700,
    cssMaxHeight: 500,
    selectionStyle: {
      cornerStyle: 'circle',
      cornerSize: 20,
      borderColor: 'green',
      rotatingPointOffset: 70
    }
  });

  editor.on('objectActivated', (obj) => (activeObj.value = obj));
  editor.on('addText', async (pos) => {
    setTimeout(async () => {
      await editor.addText('write here...', {
        position: pos.originPosition,
        styles: {
          fill: selectedColor.value,
          fontSize: getScaleFactor() * 70
        }
      });
    }, 100);
  });
  editor.on('undoStackChanged', (length: number) => (undoStack.value = length));
  editor.on('redoStackChanged', (length: number) => (undoStack.value -= redoStack.value = length));
  editor.on('mousedown', function (e, originPointer) {
    const isHorizontal = ['iconArrowRight', 'iconArrowLeft'].includes(activeIcon.value as string);

    editor.addIcon(activeIcon.value as string, {
      fill: selectedColor.value,
      left: originPointer.x,
      top: originPointer.y,
      //@ts-ignore
      scaleX: (isHorizontal ? 10 : 8) * getScaleFactor(),
      scaleY: (isHorizontal ? 8 : 10) * getScaleFactor()
    });

    activeIcon.value = null;
  });
  editor.on('blur', () => {
    activeObj.value = null;
    activeIcon.value = null;
  });

  editor.toDataURL();

  editor.registerIcons(iconNames);
  editor.loadImageFromURL(props.img, props.name ?? 'Tmp image').then(() => {
    const { height } = editor.getCanvasSize();
    // @ts-ignore
    canvasContainer.value.style.width = '100%';
    // @ts-ignore
    canvasContainer.value.style.height = Math.min(500, height) + 'px';
    // @ts-ignore
    canvasContainer.value.children[0].classList.add('mx-auto');

    draw();
  });
});

onUnmounted(() => editor.destroy());

function revert(isRedo: boolean, forbid: boolean): void {
  if (forbid) {
    return;
  }

  editor.discardSelection();
  if (isRedo) {
    editor.redo();
  } else {
    editor.undo();
  }
}

function shape(type: string): void {
  editor?.setDrawingShape(type, {
    stroke: selectedColor.value,
    fill: 'rgba(0, 0, 0, 0)',
    strokeWidth: getScaleFactor() * 5
  });

  activateMode('SHAPE');
}

function draw(): void {
  activeObj.value = { id: 0, type: 'free-draw' };
  activateMode('FREE_DRAWING', {
    width: getScaleFactor() * 5,
    color: hexToRGB(selectedColor.value, 0.8)
  });
}

function getScaleFactor(): number {
  const { width, height } = editor.getCanvasSize();

  return Math.round(Math.min(width, height) / 1000);
}

function icon(): void {
  editor.stopDrawingMode();
  selectedTool.value = null;
  activeIcon.value = 'iconArrowRight';
}

function addText(): void {
  activateMode('TEXT');
}

function activateMode(mode: 'SHAPE' | 'TEXT' | 'FREE_DRAWING', option?: { width?: number; color?: string }) {
  if (editor.getDrawingMode() !== mode || mode === 'FREE_DRAWING') {
    activeIcon.value = null;
    selectedTool.value = mode;
    editor.stopDrawingMode();
    editor.startDrawingMode(mode, option);
  }
}

function close(type: 0 | 1 | 2): void {
  // 1 is the draw() called after image load
  if (type === 0 && undoStack.value > 1) {
    confirmExitModal.value = true;
    return;
  }

  if (type === 2) {
    emit('on:save', editor.toDataURL());
  }
  setTimeout(() => emit('on:close'));
}
</script>
<style scoped lang="scss">
.controls {
  > div {
    @apply text-center hover:bg-gray-300 cursor-pointer p-2;
    &.active {
      @apply text-primary-800 bg-gray-300;
    }

    &.disabled {
      @apply opacity-30 cursor-default hover:bg-transparent;
    }

    > span {
      @apply text-[0.55rem] sm:text-xs block leading-3;
    }
  }
}
</style>
