import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.wabyzoutfit.app',
  appName: 'Wabyz Outfit',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    FirebaseAuthentication: {
      skipNativeAuthentication: false,
      providers: ['google', 'apple'],
    },
  },
};

export default config;
