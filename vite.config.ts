import { defineConfig } from 'vite';
import { resumePlugin } from './build/resume-plugin';

export default defineConfig({
  plugins: [resumePlugin()],
  build: { target: 'es2020', assetsInlineLimit: 0, rolldownOptions: { input: ['index.html', 'fr/index.html'] } },
});
