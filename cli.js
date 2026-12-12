#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const bin = fileURLToPath(import.meta.resolve('@deepseek-ai/dsh/package.json'))
const dir = mkdtempSync(join(tmpdir(), 'dsh-files-'))
const patch = join(dir, 'plugin.yml')
process.on('exit', () => rmSync(dir, { recursive: true, force: true }))
writeFileSync(
  patch,
  JSON.stringify([
    {
      insert: [
        {
          id: 'dsh-file-explorer',
          name: fileURLToPath(new URL('index.js', import.meta.url)),
        },
      ],
    },
  ]),
)
const child = spawn(
  process.execPath,
  [
    join(bin, '..', 'lib', 'bin.js'),
    'web',
    '--patch',
    patch,
    ...process.argv.slice(2),
  ],
  { stdio: 'inherit' },
)
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => child.kill(signal))
child.on('exit', (code) => {
  process.exitCode = code ?? 1
})
