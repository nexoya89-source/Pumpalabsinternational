import {defineConfig} from 'vite';

export default defineConfig({
  base: process.env.VITE_BASE ?? '/Pumpalabsinternational/',
  build: {
    outDir: 'dist',
  },
});
