import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import sharp from 'sharp';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    define: {
      'import.meta.env.MAISUA_CONVERSATION_DEMO': JSON.stringify(
        String(
          (process.env.VERCEL_ENV === 'preview' &&
            process.env.VERCEL_GIT_COMMIT_REF === 'urutz/t13-conversar-simulacion') ||
          (process.env.VERCEL !== '1' && !process.env.VERCEL_ENV && process.env.MAISUA_CONVERSATION_DEMO === '1'),
        ),
      ),
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'lengua', test: /src[\\/]data[\\/](unit[1-7]|finalExam)/ },
              { name: 'lecciones', test: /src[\\/]data[\\/]lessons/ },
              { name: 'materias', test: /src[\\/]data[\\/]subject[A-Z]/ },
            ],
          },
        },
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        async closeBundle(error?: Error) {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
            // Keep the original illustrations intact in the source tree.
            const images = path.join(srcAssets, 'images');
            for (const file of fs.readdirSync(images).filter((f) => f.endsWith('.jpg'))) {
              await sharp(path.join(images, file))
                .resize({ width: 1000, withoutEnlargement: true })
                .jpeg({ quality: 82, mozjpeg: true })
                .toFile(path.join(distAssets, 'images', file));
            }
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
