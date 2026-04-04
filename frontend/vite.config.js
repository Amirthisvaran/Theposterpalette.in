import { defineConfig } from 'vite'
import path from 'path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import TanStackRouterPlugin from '@tanstack/router-plugin/vite'
 
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), TanStackRouterPlugin()],
  server: {
    port: 3000, // specifies the port where the development server runs (http://localhost:3000)
    open: true, // automatically opens the application in the default browser when the server starts
    host: true // allows external access (e.g., testing on mobile devices within the same network)
  },
  resolve: { // configures how module imports are resolved in the project
    alias: { // defines custom shortcuts for import paths to improve readability and avoid long relative paths
      '@': path.resolve(__dirname, 'src'),
      '@assets': path.resolve(__dirname, 'src/assets'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@constants': path.resolve(__dirname, 'src/constants'),
      '@hooks': path.resolve(__dirname, 'src/hooks'),
      '@pages': path.resolve(__dirname, 'src/pages'),
      '@utils': path.resolve(__dirname, 'src/utils')
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'], // output → vendor.[hash].js
          // core React libraries separated into a vendor chunk for better caching (rarely changes)

          router: ['@tanstack/react-router'], // output → router.[hash].js
          // routing logic split into its own chunk to reduce main bundle size and improve navigation performance

          query: ['@tanstack/react-query'], // output → query.[hash].js
          // data fetching and caching library isolated to optimize API handling and reduce repeated requests

          utils: ['axios'] // output → utils.[hash].js
          // HTTP client separated to keep API logic modular and reduce main bundle size
        }
      }
    }
  }
})
