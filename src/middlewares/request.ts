import type { AxiosError, AxiosResponse } from 'axios';
import type { UnwrapNestedRefs } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { e } from '@/models/lang.ts';

type Terror = 'success' | 'info' | 'warning' | 'error';

type Alert = UnwrapNestedRefs<{
  type?: Terror;
  msg: string | null;
  closable: boolean;
}>;

export default function register(error: AxiosError, alert: Alert): Promise<never> {
  const response = error.response as AxiosResponse;
  alert.type = 'error';

  if (response === undefined || response.status >= 500) {
    alert.msg = e('error-500');
    return Promise.reject(error);
  }

  if (response.status === 401) {
    useAuthStore().logout();
  }

  const err = response.data.error;
  if (response.data.errors !== undefined || typeof err === 'object') {
    alert.msg = Object.values(response.data.errors)[0] as string;
  } else {
    alert.msg = err;
  }

  return Promise.reject(error);
}
