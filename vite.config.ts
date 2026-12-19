import { copyFileSync, readFileSync } from 'fs'
import { resolve } from 'path'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'

// The icons are bundled (no `lucide-vue-next` in a CDN import map); their license goes with them.
const lucideLicense = readFileSync(resolve(import.meta.dirname, 'node_modules/lucide-vue-next/LICENSE'), 'utf8').trim()
const lucideBanner = `/*! Includes icons from lucide-vue-next (https://lucide.dev)\n${lucideLicense.replace(/\*\//g, '* /')}\n*/`

export default defineConfig({
  plugins: [
    vue(),
    dts({
      tsconfigPath: resolve(import.meta.dirname, 'tsconfig.vue.json'),
      entryRoot: resolve(import.meta.dirname, 'src'),
      include: ['src/**/*.ts', 'src/**/*.vue'],
      exclude: ['src/**/*.spec.ts', 'src/standalone/**'],
      // One declaration file per entry: no relative imports, so `nodenext` consumers resolve them too.
      bundleTypes: true,
      // The same declarations under `.d.cts`: a `require()` host under node16 reads `.d.ts` as ESM.
      afterBuild: () => {
        for (const entry of ['index', 'mermaid', 'vue']) {
          copyFileSync(resolve(import.meta.dirname, `dist/${entry}.d.ts`), resolve(import.meta.dirname, `dist/${entry}.d.cts`))
        }
      },
    }),
  ],
  build: {
    lib: {
      entry: {
        index: resolve(import.meta.dirname, 'src/index.ts'),
        mermaid: resolve(import.meta.dirname, 'src/mermaid/index.ts'),
        vue: resolve(import.meta.dirname, 'src/vue/index.ts'),
      },
      formats: ['es', 'cjs'],
      fileName: (format, entryAlias) => `${entryAlias}.${format === 'es' ? 'mjs' : 'cjs'}`,
      cssFileName: 'style',
    },
    rollupOptions: {
      external: ['vue', /^@dskripchenko\/ui($|\/)/, '@dskripchenko/diagrams'],
      // The core shared by both entries.
      output: {
        manualChunks: (id) => (id.includes('/src/') && !id.includes('/src/vue/') && !id.includes('/src/mermaid/') ? 'core' : undefined),
        postBanner: (chunk) => (chunk.isEntry && chunk.name === 'vue' ? lucideBanner : ''),
      },
    },
    minify: false,
    sourcemap: true,
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/*.spec.ts', 'tests/**/*.spec.ts'],
  },
})
