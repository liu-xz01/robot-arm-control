import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.robotarm.control',
  appName: 'RobotArmControl',
  webDir: 'dist-web',
  server: {
    androidScheme: 'https'
  }
};

export default config;
