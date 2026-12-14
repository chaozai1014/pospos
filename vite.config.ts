import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { VitePWA } from "vite-plugin-pwa"

// 使用相对资源路径，兼容 GitHub Pages 的 /仓库名/ 子路径部署。
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon-192.png", "icon-512.png", "apple-touch-icon.png"],
      manifest: {
        name: "Personal OS",
        short_name: "Personal OS",
        description: "可爱的每日打卡与积分心愿清单",
        theme_color: "#F6F2E8",
        background_color: "#F6F2E8",
        display: "standalone",
        orientation: "portrait",
        start_url: "./",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      },
      workbox: {
        globIgnores: ["**/index.html"],
        navigateFallback: null,
        runtimeCaching: [{
          urlPattern: ({ request }) => request.mode === "navigate",
          handler: "NetworkFirst",
          options: { cacheName: "html-nav" }
        }]
      }
    })
  ],
  server: { port: 3000 },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      "@contracts": path.resolve(import.meta.dirname, "./contracts"),
      "@db": path.resolve(import.meta.dirname, "./db"),
      "db": path.resolve(import.meta.dirname, "./db")
    }
  },
  envDir: path.resolve(import.meta.dirname),
  build: { outDir: "dist", emptyOutDir: true }
})
