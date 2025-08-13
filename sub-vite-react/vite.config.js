import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import qiankun from 'vite-plugin-qiankun';

export default defineConfig(({ command }) => {
  const isDev = command === 'serve';
  
  return {
    base: '/sub-vite-react/', // 这里是你的子应用挂载路径
    cors: true,
    plugins: [
      react({
        fastRefresh: false,
      }),
      qiankun('sub-vite-react', {
        useDevMode: isDev, // 开发模式时启用 devMode
        cssIsolation: true
      }),
    ],
    server: {
      port: 7766,
      origin: 'http://localhost:7766',
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
      hmr: false,
      watch: {
        usePolling: true,
      },
    },
  };
});

