import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'

const base = '/learning-japanese/'

const pwa = VitePWA({
  registerType: 'autoUpdate',
  pwaAssets: { config: true, overrideManifestIcons: true },
  manifest: {
    name: 'Aprende japonés',
    short_name: 'Japonés',
    description: 'Gramática, vocabulario y práctica de escritura en japonés.',
    lang: 'es',
    start_url: base,
    scope: base,
    display: 'standalone',
    theme_color: '#fff8f0',
    background_color: '#fff8f0',
  },
  workbox: {
    globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
    navigateFallback: `${base}index.html`,
  },
})

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), ...(process.env.VITEST ? [] : [pwa])],
})
