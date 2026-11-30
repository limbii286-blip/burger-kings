import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

const devEntryRewrite = (): Plugin => ({
  name: 'dev-entry-rewrite',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url === '/' || req.url === '/index.html') {
        req.url = '/app.html';
      }
      next();
    });
  },
});

export default defineConfig({
  base: './',
  plugins: [devEntryRewrite(), react(), viteSingleFile()],
  build: {
    rollupOptions: {
      input: 'app.html',
    },
  },
});
