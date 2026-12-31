import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { createDevProxy } from './src/lib/gatewayProxyConfig.js';

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const server = {
    port: 5173,
  };

  if (command === 'serve') {
    server.proxy = createDevProxy(env.VITE_API_URL);
  }

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server,
  };
});
