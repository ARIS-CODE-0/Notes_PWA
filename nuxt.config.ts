export default defineNuxtConfig({
  ssr: false,
  modules: ['@vite-pwa/nuxt'],
  pwa: {
    registerType: 'autoUpdate',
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
