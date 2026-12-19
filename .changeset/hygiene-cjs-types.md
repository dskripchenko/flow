---
'@dskripchenko/flow': patch
---

Types for `require()` under `moduleResolution: node16` and `nodenext`: the build also writes `dist/index.d.cts`, `dist/mermaid.d.cts` and `dist/vue.d.cts`, and `exports[*].require.types` points at them. Before, a CommonJS host read the `.d.ts` files as ESM ("Masquerading as ESM"). CI now also runs on Node 26 and checks the package with publint and arethetypeswrong.
