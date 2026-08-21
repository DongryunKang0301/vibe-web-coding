import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        experience: fileURLToPath(new URL('./experience.html', import.meta.url)),
        sports: fileURLToPath(new URL('./sports.html', import.meta.url)),
      },
    },
  },
});
