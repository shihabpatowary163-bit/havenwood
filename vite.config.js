import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset paths make the build work both locally and on GitHub Pages
// regardless of the repository name.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { sourcemap: false, target: 'es2020' }
});
