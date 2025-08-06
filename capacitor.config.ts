import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.improov.biz',
  appName: 'capacitor-app',
  webDir: 'dist',
  android: {
    allowMixedContent: false
  }
};

export default config;
