import { defineConfig } from 'vite';
import electron from 'vite-plugin-electron';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    electron([
      {
        entry: 'src/main/main.ts',
        vite: {
          build: {
            outDir: 'dist',
          },
        },
      },
      {
        entry: 'src/ipc/preload.ts',
        vite: {
          build: {
            outDir: 'dist',
            lib: {
              entry: 'src/ipc/preload.ts',
              formats: ['cjs'],
              fileName: 'preload',
            },
          },
        },
      },
    ]),
  ],
  build: {
    outDir: './dist',
    emptyOutDir: true,
    copyPublicDir: false,
    rolldownOptions: {
      input: {
        index: 'index.html',
      },
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor',
              test: /node_modules/,
            },
            {
              name: 'react',
              test: /node_modules[\\/]react/,
              priority: 1,
            },
          ],
        },
      },
    },
  },
});
