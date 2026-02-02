import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [inspectAttr(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        'privacy-policy': path.resolve(__dirname, 'privacy-policy.html'),
        'terms-of-service': path.resolve(__dirname, 'terms-of-service.html'),
        'cookie-policy': path.resolve(__dirname, 'cookie-policy.html'),
        'gdpr': path.resolve(__dirname, 'gdpr.html'),
      },
    },
  },
});
