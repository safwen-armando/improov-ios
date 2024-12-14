import axios, { type AxiosResponse } from 'axios';

const headerName = 'x-invalidate-caches';
export const INVALIDATE_CACHE = { headers: { [headerName]: true } };

export function tryInvalidateCaches(response: AxiosResponse): AxiosResponse {
  if (response.config.headers[headerName]) {
    clearAxiosCache();
  }

  return response;
}

export function clearAxiosCache() {
  // @ts-ignore
  for (const key in axios.storage.data) {
    // @ts-ignore
    axios.storage.remove(key);
  }
}
