import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `bun run build` → dist/index.html tek dosya; çift tıklayınca sunucusuz açılır.
export default defineConfig({ base: './', plugins: [react(), viteSingleFile()] });
