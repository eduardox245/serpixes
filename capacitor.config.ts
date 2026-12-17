import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.placeholder.learncode',
  appName: '{{APP_NAME}}',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_byte',
      iconColor: '#14B8A6',
    },
  },
};

export default config;
