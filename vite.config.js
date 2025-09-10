import { fileURLToPath, URL } from 'node:url'
<<<<<<< HEAD
import tailwindcss from '@tailwindcss/vite'
=======

>>>>>>> master
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
<<<<<<< HEAD
    tailwindcss()
=======
>>>>>>> master
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
