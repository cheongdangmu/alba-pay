import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs'],
  target: 'node20',
  outDir: 'dist',
  clean: true,
  sourcemap: true,
  // @albapay/shared 등 워크스페이스 TS 소스를 번들에 포함시킨다.
  noExternal: ['@albapay/shared'],
});
