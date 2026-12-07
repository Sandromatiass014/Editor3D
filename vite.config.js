import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    optimizeDeps: {
        include: ['three', '@react-three/fiber', '@react-three/drei'],
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    'react-vendor': ['react', 'react-dom', 'zustand'],
                    'three-core': ['three'],
                    'three-react': ['@react-three/fiber', '@react-three/drei', 'three-stdlib'],
                    'ui-vendor': ['lucide-react'],
                },
            },
        },
    },
});
