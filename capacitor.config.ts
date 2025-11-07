import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // TODO: Update this to your final bundle identifier (e.g., com.harveyio.aiarchitect)
  appId: 'com.company.aiarchitect',
  appName: 'Ai Architect',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
