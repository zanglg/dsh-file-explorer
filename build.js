import { build } from 'esbuild'
await build({
  entryPoints: ['src/panel.jsx'],
  bundle: true,
  platform: 'browser',
  format: 'cjs',
  external: ['react', 'react-dom'],
  outfile: 'client.js',
  banner: {
    js: 'window.__ModuleLoader__.load({id:"dsh-file-explorer", factory(require){const module={exports:{}};',
  },
  footer: { js: 'return module.exports;}});' },
})
