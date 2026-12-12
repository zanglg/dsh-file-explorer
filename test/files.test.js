import test from 'node:test'
import assert from 'node:assert/strict'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  mkdtemp,
  rm,
  readFile,
  readdir,
  writeFile,
  symlink,
  mkdir,
  realpath,
} from 'node:fs/promises'
import { change } from '../files.js'
async function setup(t) {
  const root = await realpath(await mkdtemp(join(tmpdir(), 'explorer-')))
  t.after(() => rm(root, { force: true, recursive: true }))
  return { root, run: (action, path, to) => change(root, { action, path, to }) }
}
test('create, rename, copy a tree, move, recover trash', async (t) => {
  const { root, run } = await setup(t)
  await run('folder', 'src')
  await run('file', 'src/example')
  await writeFile(join(root, 'src/example'), '你好')
  await run('move', 'src/example', 'src/file #1')
  await run('copy', 'src', 'backup')
  await run('move', 'backup/file #1', 'outside')
  await run('delete', 'src')
  const trash = join(root, '.dsh-explorer-trash')
  const id = (await readdir(trash)).find((name) => name.startsWith('removed-'))
  for (const file of [join(trash, id, 'src/file #1'), join(root, 'outside')])
    assert.equal(await readFile(file, 'utf8'), '你好')
})
test('reject traversal, metadata, links and filesystem roots', async (t) => {
  const { root, run } = await setup(t)
  for (const path of [
    '',
    '..',
    '../bad',
    '/tmp/test',
    'C:/foo',
    'x\\y',
    'x/../y',
    '.git/config',
    '.dsh-explorer-trash/x',
    'a//b',
    'COM1',
  ])
    await assert.rejects(run('file', path))
  await mkdir(join(root, 'dir'))
  await symlink(join(root, 'dir'), join(root, 'link'), 'junction')
  await assert.rejects(run('file', 'link/out'))
  await assert.rejects(run('delete', 'link'))
  await assert.rejects(change('/', { action: 'folder', path: 'invalid' }))
})
test('prevent overwrites and recursive copies', async (t) => {
  const { run } = await setup(t)
  await run('folder', 'src')
  await run('file', 'a')
  await run('file', 'b')
  for (const action of ['copy', 'move']) {
    await assert.rejects(run(action, 'src', 'src/deep'))
    await assert.rejects(run(action, 'a', 'b'))
  }
  await assert.rejects(run('file', 'a'))
})
