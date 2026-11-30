import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  plugins: [tailwindcss()],
  optimizeDeps: {
    entries: ['src/main.tsx'],
    noDiscovery: true,
    include: ['react', 'react-dom/client', 'lucide-react', '@excalidraw/excalidraw'],
  },
});
