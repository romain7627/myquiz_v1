import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // VitePWA({
    //   registerType: 'autoUpdate',
    //   workbox: {
    //     globPatterns: ['**/*.{js,css,html,ico,png,svg}']
    //   },
    //   includeAssets: ['favicon.ico'],
    //   manifest: {
    //     name: 'myquiz',
    //     short_name: 'myquiz',
    //     description: 'Quizzes de codage',
    //     theme_color: '#22c55e',
    //     background_color: '#f8fafc',
    //     display: 'standalone',
    //     start_url: '/',
    //     icons: [
    //       { src: '/vite.svg', sizes: 'any', type: 'image/svg+xml' }
    //     ]
    //   }
    // })
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
      },
      '/uploads': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
      },
    },
  },  
})
