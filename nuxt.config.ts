export default defineNuxtConfig({
  ssr: false,
  nitro: {
    preset: 'static'
  },
  modules: ['@vite-pwa/nuxt'],
  pwa: {
    registerType: 'autoUpdate',
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,png,ico}']
    },
    manifest: {
      name: 'QuickNote Offline',
      short_name: 'QuickNote',
      start_url: '/',
      display: 'standalone',
      theme_color: '#111111',
      background_color: '#ffffff'
    }
  }
})
