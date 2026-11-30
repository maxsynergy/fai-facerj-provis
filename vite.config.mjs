import { cpSync, mkdirSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        album: resolve(root, 'album.html')
      }
    }
  },
  plugins: [{
    name: 'copy-album-webp-assets',
    closeBundle() {
      const source = resolve(root, 'album');
      const destination = resolve(root, 'dist', 'album');
      mkdirSync(destination, { recursive: true });
      readdirSync(source)
        .filter((file) => file.endsWith('.webp'))
        .forEach((file) => cpSync(resolve(source, file), resolve(destination, file)));
    }
  }]
});
