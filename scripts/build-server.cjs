const esbuild = require('esbuild');

esbuild.buildSync({
  entryPoints: ['server.ts'],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  external: ['vite', 'pg-native'],
  define: {
    'globalThis.__AVR_PRODUCTION_BUNDLE__': 'true',
  },
  outfile: 'app.js',
});
