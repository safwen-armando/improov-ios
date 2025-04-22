import { ref } from 'vue';
import { Capacitor } from '@capacitor/core';

export type DeviceType = 'native' | 'web';

const currentDevice = ref<DeviceType>(detectDevice());
const isForceOverridden = ref<boolean>(false);

function detectDevice(): DeviceType {
  if (typeof window !== 'undefined' && 'Capacitor' in window) {
    try {
      const platform = Capacitor.getPlatform();
      return platform === 'web' ? 'web' : 'native';
    } catch (e) {
      console.error('Error accessing Capacitor platform:', e);
    }
  }

  const isNative = (typeof window !== 'undefined' && 'cordova' in window) || window.navigator.product === 'ReactNative';

  return isNative ? 'native' : 'web';
}

export function toggleDeviceView(): void {
  isForceOverridden.value = true;
  currentDevice.value = currentDevice.value === 'native' ? 'web' : 'native';
}

export function resetDeviceView(): void {
  isForceOverridden.value = false;
  currentDevice.value = detectDevice();
}

export function useDeviceDetection() {
  return {
    currentDevice,
    isForceOverridden,
    isWebView: () => currentDevice.value === 'web',
    isNativeView: () => currentDevice.value === 'native',
    toggleDeviceView,
    resetDeviceView
  };
}
