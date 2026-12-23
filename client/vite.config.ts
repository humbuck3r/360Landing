import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // Puerto fijo: tiene que coincidir con CLIENT_ORIGIN en server/.env
  server: { port: 5175, strictPort: true },
});
