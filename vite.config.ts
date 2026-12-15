import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'cross-fetch': path.resolve(__dirname, 'src/lib/safeFetch.ts'),
      'whatwg-fetch': path.resolve(__dirname, 'src/lib/safeFetch.ts'),
      'isomorphic-fetch': path.resolve(__dirname, 'src/lib/safeFetch.ts'),
      '@supabase/node-fetch': path.resolve(__dirname, 'src/lib/safeFetch.ts')
    }
  },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'supabase-vendor': ['@supabase/supabase-js', '@tanstack/react-query'],
          'lucide-icons': ['lucide-react']
        }
      }
    }
  }
});
