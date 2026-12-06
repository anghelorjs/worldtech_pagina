import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HeroSurface } from './src/frontend/components/hero/HeroSurface';
import { Preloader } from './src/frontend/components/hero/Preloader';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import viteCompression from 'vite-plugin-compression';

export default defineConfig({
  plugins: [
    {
      name: 'world-tech-hero-html',
      transformIndexHtml: {
        order: 'pre',
        handler: html => html
          .replace('<!-- wt-hero -->', renderToStaticMarkup(createElement(HeroSurface)))
          .replace('<!-- wt-intro -->', renderToStaticMarkup(createElement(Preloader))),
      },
    },
    react(),
    viteCompression({
      algorithm: 'gzip',
      ext: '.gz',
    }),
    viteCompression({
      algorithm: 'brotliCompress',
      ext: '.br',
    }),
    visualizer({
      open: false,
      filename: 'dist/stats.html',
    }),
  ],
  
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-helmet-async'],
          'icons': ['./src/frontend/assets/icons/index.tsx'],
        },
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]',
      },
    },
    chunkSizeWarningLimit: 1000,
    assetsInlineLimit: 4096,
  },

  server: {
    open: true,
    cors: true,
    proxy: { '/api/visitas.php': 'http://127.0.0.1:8080' },
  },

  optimizeDeps: {
    include: ['react', 'react-dom', 'react-helmet-async'],
  },
});