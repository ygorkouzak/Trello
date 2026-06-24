import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// O front-end é servido pelo Express em produção (pasta dist/).
// Em desenvolvimento, o Vite roda na 5173 e faz proxy de /api para o servidor (3001).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
  build: {
    outDir: 'dist',
  },
});
