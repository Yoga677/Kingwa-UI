import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  root: path('.'),
  base: './',

  plugins: [react()],

  // Import the UI library directly from source.
  resolve: {
    alias: {
      'kigwa-ui': path('../src/index.ts'),
    },
  },

  build: {
    outDir: path('../dist-docs'),
    emptyOutDir: true,
    cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5'],
  },
})

// import react from '@vitejs/plugin-react'
// import { fileURLToPath } from 'node:url'
// import { defineConfig } from 'vite'

// const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// export default defineConfig({
//   root: path('.'),
//   base: './',
//   plugins: [react()],
//   // The site imports the library the way users do, but from source.
//   resolve: { alias: { 'kigwa-ui': path('../src/index.ts') } },
//   build: {
//     outDir: path('../dist-docs'),
//     emptyOutDir: true,
//     cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5'],
//   },
// })
