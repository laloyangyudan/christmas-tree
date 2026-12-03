import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base 使用相对路径，保证部署在 GitHub Pages 的子路径（/仓库名/）下也能正常加载资源
export default defineConfig({
  base: './',
  plugins: [react()],
})