import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir:'./puppet-viewer/tests',timeout:120000,workers:1,
  use:{baseURL:'http://127.0.0.1:5173',browserName:'chromium',channel:'chrome',viewport:{width:1440,height:1100},launchOptions:{args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}},
  webServer:{command:'node node_modules/vite/bin/vite.js --config puppet-viewer/vite.config.ts --host 127.0.0.1',url:'http://127.0.0.1:5173',reuseExistingServer:true,timeout:30000},
});
