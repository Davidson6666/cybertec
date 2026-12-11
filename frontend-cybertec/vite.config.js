import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // caminho absoluto: com "./" as rotas de dois níveis (/assistencia/servico)
  // pediam o JavaScript em /assistencia/assets/... e a página abria em branco
  base: "/",
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    watch: {
      ignored: ['**/dist.zip']
    }
  }
})
