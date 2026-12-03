import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// Publicado em https://<usuario>.github.io/ignismind/
const base = process.env.BASE_PATH ?? '/ignismind/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        id: base,
        name: 'IgnisMind',
        short_name: 'IgnisMind',
        description: 'Aprendizagem adaptada à sua mente.',
        lang: 'pt-BR',
        start_url: base,
        scope: base,
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#4f46e5',
        background_color: '#f7f5ff',
        categories: ['education'],
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        navigateFallback: `${base}index.html`,
        navigateFallbackDenylist: [/\/baixar\//, /\.apk$/, /\/\.well-known\//],
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
        // A página de download sempre vem da internet (nunca de cache antigo)
        globIgnores: ['**/*.apk', 'baixar/**'],
      },
    }),
  ],
})
