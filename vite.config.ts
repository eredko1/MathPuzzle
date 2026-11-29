import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        // separate, cacheable chunks: the math renderer, the framework and the (large) question/lesson content
        manualChunks(id: string) {
          if (id.includes('node_modules/katex')) return 'katex'
          if (id.includes('node_modules/react')) return 'react'
          if (id.includes('/src/learn/content/') || id.includes('/src/quiz/gen/') || id.includes('/src/quiz/bank/')) return 'content'
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Daily Spark',
        short_name: 'Daily Spark',
        description: 'A daily dose of knowledge to keep your mind sharp: quizzes, short lessons and number crosswords. No ads, works offline.',
        theme_color: '#f8f7f3',
        background_color: '#f8f7f3',
        display: 'standalone',
        orientation: 'any',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'], maximumFileSizeToCacheInBytes: 6 * 1024 * 1024 },
    }),
  ],
})
