import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

export default defineConfig({
  plugins: [uni()],
  server: {
    port: 8080,
    open: true,
    host: '0.0.0.0'
  },
  build: {
    target: 'es6',
    cssTarget: 'chrome61'
  }
})


