<template>
  <div class="relative">
    <div
      :class="{
        'relative border rounded before:content-[\'Please_Sign_Here...\'] before:absolute before:w-full before:left-0 before:top-[40%] before:text-[#e5e5e5] before:text-4xl before:max-sm:text-xl before:pointer-events-none before:text-center before:italic before:hover:content-[\'\']':
          isEmpty,
        'relative border rounded': !isEmpty
      }"
      class=""
    >
      <canvas ref="canvasEl" :style="{ 'background-color': backgroundColor }" />
    </div>
    <div class="flex px-4 py-3 gap-1 pr-0 pl-0">
      <Button class="px-5 max-sm:text-xs" is-outline red @click="cancel">Cancel</Button>
      <div class="grow text-right">
        <Button class="px-5 me-2 max-sm:text-xs" transparent :disabled="isEmpty" @click="clear">Clear</Button>
        <Button class="px-5 max-sm:text-xs" @click="save" :disabled="isEmpty || (hasInitial && !initial)">{{
          saveText
        }}</Button>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { onMounted, onUnmounted, ref } from 'vue';
import Button from '@/components/Form/Button.vue';
import SignaturePad from 'signature_pad';

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'on:cancel'): void;
  (e: 'on:done', signature: string, secondSignatureWithTimestamp?: string): void;
}>();

const props = withDefaults(
  defineProps<{
    backgroundColor?: string;
    penColor?: string;
    saveText?: string;
    closeOnSave?: boolean;
    format?: string;
    hasInitial?: boolean;
    initial?: string;
    name?: string;
    showTimestamp?: boolean;
  }>(),
  {
    backgroundColor: 'rgb(255, 255, 255)',
    penColor: '#000000',
    saveText: 'Adopt and Sign',
    format: 'image/png',
    closeOnSave: true,
    showTimestamp: false
  }
);

let signaturePad: SignaturePad;
const isEmpty = ref<boolean>(true);
const canvasEl = ref<HTMLCanvasElement | null>(null);

onMounted(() => {
  signaturePad = new SignaturePad(canvasEl?.value as HTMLCanvasElement, {
    // It's Necessary to use an opaque color when saving image as JPEG;
    // this option can be omitted if only saving as PNG or SVG
    penColor: props.penColor,
    dotSize: 3, // Increase dot size for thicker signature
    minWidth: 2, // Minimum width of signature
    maxWidth: 4 // Maximum width of signature
  });

  signaturePad.addEventListener('beginStroke', checkIfEmpty);
  signaturePad.addEventListener('endStroke', checkIfEmpty);
  signaturePad.addEventListener('beforeUpdateStroke', checkIfEmpty);
  signaturePad.addEventListener('afterUpdateStroke', checkIfEmpty);

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
});

onUnmounted(() => {
  window.removeEventListener('resize', resizeCanvas);
});

function resizeCanvas() {
  if (!canvasEl.value) {
    return;
  }

  // @ts-ignore
  canvasEl.value.width = canvasEl.value.parentElement.clientWidth;
  if (window.innerWidth <= 640) {
    canvasEl.value.height = 315;
  } else {
    canvasEl.value.height = 315;
  }
  signaturePad.clear();
}

function clear() {
  signaturePad.clear();
  isEmpty.value = true;
}

function cancel() {
  emit('on:cancel');
  clear();
}

function save() {
  if (isEmpty.value) return;

  //@ts-ignore
  const img = signaturePad.removeBlanks(props.format);

  if (props.name || (props.showTimestamp && !isEmpty.value)) {
    addNameAndTimestamp(img).then((newImg) => {
      emitSignature(newImg, img);
    });
  } else {
    emitSignature(img);
  }
}

function emitSignature(img: string, secondImage?: string) {
  emit('update:modelValue', img);
  emit('on:done', img, secondImage);
  if (props.closeOnSave) {
    emit('on:cancel');
  }
}

function checkIfEmpty() {
  isEmpty.value = signaturePad.isEmpty();
}

//@ts-ignore
SignaturePad.prototype.removeBlanks = function (type: string): string {
  //@ts-ignore
  const canvas = this._ctx.canvas;
  const originalCtx = canvas.getContext('2d');
  const originalWidth = canvas.width;
  const originalHeight = canvas.height;
  const imageData = originalCtx.getImageData(0, 0, originalWidth, originalHeight);

  let minX = originalWidth + 1,
    maxX = -1,
    minY = originalHeight + 1,
    maxY = -1,
    x = 0,
    y = 0,
    currentPixelColorValueIndex;

  for (y = 0; y < originalHeight; y++) {
    for (x = 0; x < originalWidth; x++) {
      currentPixelColorValueIndex = (y * originalWidth + x) * 4;
      const currentPixelAlphaValue = imageData.data[currentPixelColorValueIndex + 3];
      if (currentPixelAlphaValue > 0) {
        if (minX > x) minX = x;
        if (maxX < x) maxX = x;
        if (minY > y) minY = y;
        if (maxY < y) maxY = y;
      }
    }
  }

  const croppedWidth = maxX - minX;
  const croppedHeight = maxY - minY;
  if (croppedWidth < 0 || croppedHeight < 0) {
    return '';
  }

  const cuttedImageData = originalCtx.getImageData(minX, minY, croppedWidth, croppedHeight);
  const croppedCanvas = document.createElement('canvas'),
    croppedCtx = croppedCanvas.getContext('2d');

  croppedCanvas.width = croppedWidth;
  croppedCanvas.height = croppedHeight;
  croppedCtx?.putImageData(cuttedImageData, 0, 0);

  return croppedCanvas.toDataURL(type);
};

function addNameAndTimestamp(signatureImg: string): Promise<string> {
  if (!props.name && !props.showTimestamp) return Promise.resolve(signatureImg);

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return Promise.resolve(signatureImg);

  const img = new Image();
  // in case you’re loading from another origin and need to avoid tainting:
  // img.crossOrigin = 'anonymous';
  img.src = signatureImg;

  return new Promise<string>((resolve) => {
    img.onload = () => {
      const verticalPadding = 90;
      const horizontalPadding = 20;
      const imageScale = 0.6;

      // scaled image dimensions
      const scaledW = img.width * imageScale;
      const scaledH = img.height * imageScale;
      console.log(`drawing image at ${scaledW}×${scaledH} on a canvas of width TBD`);

      // measure text
      ctx.font = '48px Arial';
      let totalTextWidth = 0;
      let authorName = '';
      let dateText = '';

      if (props.name) {
        authorName = props.name;
        totalTextWidth += ctx.measureText(authorName).width;
      }

      if (props.showTimestamp) {
        const today = new Date();
        const opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
        dateText = `(${today.toLocaleDateString('en-US', opts)})`;
        if (authorName) totalTextWidth += 30;
        totalTextWidth += ctx.measureText(dateText).width;
      }

      // final canvas size
      const requiredWidth = totalTextWidth + horizontalPadding * 2;
      const canvasW = Math.max(scaledW, requiredWidth);
      const canvasH = scaledH + verticalPadding;

      canvas.width = canvasW;
      canvas.height = canvasH;

      // after resizing, the context is reset—reapply smoothing
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // clear any garbage (should be clean already, but just in case)
      ctx.clearRect(0, 0, canvasW, canvasH);

      // draw the scaled image
      const imageX = (canvasW - scaledW) / 2;
      ctx.drawImage(img, imageX, 0, scaledW, scaledH);

      // draw the separator line and text
      ctx.font = '35px Arial';
      ctx.fillStyle = '#002366';

      const sepY = scaledH + 40;
      ctx.beginPath();
      ctx.moveTo(0, sepY);
      ctx.lineTo(canvasW, sepY);
      ctx.strokeStyle = '#002366';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const textY = sepY + 40;
      const textX = horizontalPadding;

      if (authorName) {
        ctx.fillText(authorName, textX, textY);
      }
      if (dateText) {
        const dateX = authorName
                      ? textX + ctx.measureText(authorName).width + 30
                      : textX;
        ctx.fillText(dateText, dateX, textY);
      }

      resolve(canvas.toDataURL(props.format));
    };
    img.onerror = () => {
      console.error('Failed to load signature image:', signatureImg);
      resolve(signatureImg);
    };
  });
}

</script>
<style scoped>
.smooth-scroll-ios {
  -webkit-overflow-scrolling: touch;
}

.smooth-scroll-ios::-webkit-scrollbar {
  display: none;
}

.content-body.empty:before {
  content: 'Please Sign Here...';
  position: absolute;
  width: 100%;
  left: 0;
  top: 40%;
  color: #e5e5e5;
  font-size: 4rem;
  pointer-events: none;
  text-align: center;
  font-style: italic;
}

@media (max-width: 640px) {
  .content-body.empty:before {
    font-size: 1.5rem;
  }
}

.content-body.empty:hover:before {
  content: '';
}
</style>
