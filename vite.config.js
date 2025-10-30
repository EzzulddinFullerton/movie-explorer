import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const repoName = 'movie-explorer';

export default defineConfig({
  plugins: [react()],
  base: `/${repoName}/`,
});