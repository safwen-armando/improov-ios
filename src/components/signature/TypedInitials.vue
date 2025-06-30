<template>
  <div class="relative">
    <div class="border rounded p-4 bg-white min-h-[200px] flex flex-col">
      <div class="flex-1 flex items-center justify-center">
        <input
          v-model="initialsText"
          type="text"
          placeholder="Type your initials..."
          class="text-4xl sm:text-6xl text-center border-none outline-none bg-transparent w-full !uppercase"
          style="font-family: 'Dancing Script', 'Brush Script MT', cursive; color: #002366"
          maxlength="5"
          @input="checkIfEmpty"
        />
      </div>
      <div v-if="!isEmpty" class="mt-4 border-t pt-4">
        <div class="text-sm text-gray-600 text-center">
          <div v-if="name" class="font-medium">{{ name }}</div>
          <div v-if="showTimestamp">{{ currentDate }}</div>
        </div>
      </div>
    </div>
    <div class="flex px-4 py-3 gap-1 pr-0 pl-0">
      <Button class="px-5 max-sm:text-xs" is-outline red @click="cancel">Cancel</Button>
      <div class="grow text-right">
        <Button class="px-5 me-2 max-sm:text-xs" transparent :disabled="isEmpty" @click="clear">Clear</Button>
        <Button class="px-5 max-sm:text-xs" @click="save" :disabled="isEmpty">{{ saveText }}</Button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue';
import Button from '@/components/Form/Button.vue';

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'on:cancel'): void;
  (e: 'on:done', initials: string, secondInitialsWithTimestamp?: string): void;
}>();

const props = withDefaults(
  defineProps<{
    backgroundColor?: string;
    textColor?: string;
    saveText?: string;
    closeOnSave?: boolean;
    format?: string;
    name?: string;
    showTimestamp?: boolean;
  }>(),
  {
    backgroundColor: 'transparent',
    textColor: '#002366',
    saveText: 'Save Initials',
    format: 'image/png',
    closeOnSave: true,
    showTimestamp: true
  }
);

const initialsText = ref<string>('');
const isEmpty = ref<boolean>(true);

const currentDate = computed(() => {
  const today = new Date();
  const opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return `(${today.toLocaleDateString('en-US', opts)})`;
});

onMounted(() => {
  // Simple font preload by creating an invisible element
  const preloader = document.createElement('span');
  preloader.style.fontFamily = '"Dancing Script", cursive';
  preloader.style.fontSize = '1px';
  preloader.style.fontWeight = 'bold';
  preloader.style.position = 'absolute';
  preloader.style.left = '-9999px';
  preloader.textContent = 'preload';
  document.body.appendChild(preloader);

  setTimeout(() => document.body.removeChild(preloader), 50);
});

function checkIfEmpty() {
  isEmpty.value = !initialsText.value.trim();
}

function clear() {
  initialsText.value = '';
  isEmpty.value = true;
}

function cancel() {
  emit('on:cancel');
  clear();
}

function save() {
  if (isEmpty.value) return;

  const img = createInitialsImage();

  if (props.name || props.showTimestamp) {
    addNameAndTimestamp(img).then((newImg) => {
      emitInitials(newImg, img);
    });
  } else {
    emitInitials(img);
  }
}

function emitInitials(initialWithTimestamp: string, initialWithoutTimestamp?: string) {
  emit('update:modelValue', initialWithTimestamp);
  emit('on:done', initialWithTimestamp, initialWithoutTimestamp);
  if (props.closeOnSave) {
    emit('on:cancel');
  }
}

function createInitialsImage(): string {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  canvas.width = 400;
  canvas.height = 200;

  ctx.fillStyle = props.backgroundColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = 'bold 140px "Dancing Script", "Brush Script MT", cursive';
  ctx.fillStyle = props.textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillText(initialsText.value.trim(), canvas.width / 2, canvas.height / 2);

  return canvas.toDataURL(props.format);
}

function addNameAndTimestamp(initialsImg: string): Promise<string> {
  if (!props.name && !props.showTimestamp) return Promise.resolve(initialsImg);

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return Promise.resolve(initialsImg);

  const img = new Image();
  img.src = initialsImg;

  return new Promise<string>((resolve) => {
    img.onload = () => {
      const verticalPadding = 90;
      const horizontalPadding = 20;
      const imageScale = 0.8;

      const scaledW = img.width * imageScale;
      const scaledH = img.height * imageScale;

      ctx.font = '35px Arial';
      let totalTextWidth = 0;
      let authorName = '';
      let dateText = '';

      if (props.name) {
        authorName = props.name;
        totalTextWidth += ctx.measureText(authorName).width;
      }

      if (props.showTimestamp) {
        dateText = currentDate.value;
        if (authorName) totalTextWidth += 30;
        totalTextWidth += ctx.measureText(dateText).width;
      }

      const requiredWidth = totalTextWidth + horizontalPadding * 2;
      const canvasW = Math.max(scaledW, requiredWidth);
      const canvasH = scaledH + verticalPadding;

      canvas.width = canvasW;
      canvas.height = canvasH;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      ctx.clearRect(0, 0, canvasW, canvasH);

      const imageX = (canvasW - scaledW) / 2;
      ctx.drawImage(img, imageX, 0, scaledW, scaledH);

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
        const dateX = authorName ? textX + ctx.measureText(authorName).width + 30 : textX;
        ctx.fillText(dateText, dateX, textY);
      }

      resolve(canvas.toDataURL(props.format));
    };
    img.onerror = () => {
      console.error('Failed to load initials image:', initialsImg);
      resolve(initialsImg);
    };
  });
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=block');

input::placeholder {
  font-family: 'Dancing Script', 'Brush Script MT', cursive !important;
  color: #cbd5e0;
  font-size: 0.5em;
}

@media (max-width: 640px) {
  input::placeholder {
    font-size: 0.7em;
  }
}
</style>
