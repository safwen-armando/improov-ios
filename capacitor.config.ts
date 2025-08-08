import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.improov.biz',
  appName: 'capacitor-app',
  webDir: 'dist',
  android: {
    allowMixedContent: false
  },
  plugins: {
    keyboard: {
      resizeMode: 'none'
    }
  }
};

export default config;
