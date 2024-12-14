<template>
  <component :is="$route.meta.layout || 'main'" :key="$route.fullPath + refresh">
    <RouterView />
  </component>
  <div class="fixed bottom-0 p-2 w-full z-[61]">
    <Alert v-bind="alert" @on:close="() => (alert.msg = null)" />
  </div>
</template>
<script setup lang="ts">
import Alert from '@/components/Alert.vue';
import { nextTick, provide, reactive, ref } from 'vue';
import axios from 'axios';
import failInterceptor from '@/middlewares/request';
import { tryInvalidateCaches } from '@/models/request';
import { useRouter } from 'vue-router';

type Terror = 'success' | 'info' | 'warning' | 'error';

const router = useRouter();
const refresh = ref<number>(0);

const alert = reactive<{ type?: Terror; msg: string | null; closable: boolean; timeout: number }>({
  type: void 0,
  msg: null,
  closable: true,
  timeout: 0
});

provide('refresh', () => (refresh.value += 1));

provide('alert', (msg: string | string[] | null = null, type: Terror = 'error', closeAfter: number = 5000): void => {
  if (alert.msg !== null) {
    alert.msg = null;
    clearTimeout(alert.timeout);
  }

  nextTick().then(() => {
    alert.type = type;
    alert.msg = Array.isArray(msg) ? msg.join(', ') : msg;
    if (alert.msg !== null && (alert.closable = closeAfter > 0)) {
      alert.timeout = setTimeout(() => (alert.msg = null), closeAfter);
    }
  });
});

router.afterEach(() => {
  alert.msg = null;
});

axios.interceptors.response.use(tryInvalidateCaches, (e) => failInterceptor(e, alert));
</script>
