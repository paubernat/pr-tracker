import { defineConfig } from 'vite';

// No @vitejs/plugin-react: React/ReactDOM are loaded as UMD globals in index.html
// (the design-system bundle needs a global `React`). We just tell esbuild to use the
// classic JSX transform so JSX compiles to `React.createElement` against that global.
export default defineConfig({
  esbuild: {
    jsx: 'transform',
    jsxFactory: 'React.createElement',
    jsxFragment: 'React.Fragment',
  },
  server: {
    port: 5173,
    // Dev: proxy API calls to the Node service (server/). Phase 1 onwards.
    proxy: {
      '/api': 'http://localhost:8787',
    },
  },
  // Vitest: jsdom + a setup file that stubs the design-system globals so the
  // ESM component modules import cleanly without the real DS bundle.
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.js'],
  },
});
