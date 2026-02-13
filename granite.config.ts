import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'color-mood',
  web: {
    host: '0.0.0.0',
    port: 3028,
    commands: {
      dev: 'rsbuild dev',
      build: 'rsbuild build',
    },
  },
  permissions: [],
  outdir: 'dist',
  brand: {
    displayName: '컬러 무드',
    icon: 'https://raw.githubusercontent.com/jino123413/app-logos/master/color-mood.png',
    primaryColor: '#A78BFA',
    bridgeColorMode: 'basic',
  },
  webViewProps: {
    type: 'partner',
  },
});
