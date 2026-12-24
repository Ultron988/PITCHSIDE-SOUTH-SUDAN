import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const espnProxies = {
  '/_espn-soccer': {
    target: 'https://site.api.espn.com',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/_espn-soccer/, '/apis/site/v2/sports/soccer')
  },
  '/_espn-core': {
    target: 'https://sports.core.api.espn.com',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/_espn-core/, '/v2/sports/soccer')
  }
};

export default defineConfig({
  plugins: [react()],
  server: { proxy: espnProxies },
  preview: { proxy: espnProxies }
});
