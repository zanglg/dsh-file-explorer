import {
  lstat,
  mkdir,
  rename,
  writeFile,
  copyFile,
  readdir,
  realpath,
  mkdtemp,
} from 'node:fs/promises'
import { constants } from 'node:fs'
import { join, parse, basename } from 'node:path'

const trash = '.dsh-explorer-trash'
function check(value) {
  if (typeof value !== 'string' || !value || value.length > 4096)
    throw Error('Invalid path')
  const parts = value.split('/')
  for (const part of parts) {
    if (
      !part ||
      /[\\:\x00-\x1f]/.test(part) ||
      /[. ]$/.test(part) ||
      ['.git', trash].includes(part.toLowerCase()) ||
      /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(part)
    )
      throw Error('Invalid or protected path')
  }
  return parts
}

// Every existing component must be a real directory or regular file.
async function inspect(root, parts) {
  let path = root,
    info
  for (const part of parts) {
    path = join(path, part)
    info = await lstat(path)
    if (!info.isDirectory() && !info.isFile())
      throw Error('Links and special files are unsupported')
  }
  return { path, info }
}

async function vacant(path) {
  try {
    await lstat(path)
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  throw Error('Destination exists')
}

async function duplicate(source, destination, info) {
  if (info.isFile())
    return copyFile(source, destination, constants.COPYFILE_EXCL)
  await mkdir(destination)
  for (const name of await readdir(source)) {
    const child = await inspect(source, check(name))
    await duplicate(child.path, join(destination, name), child.info)
  }
}

export async function change(root, { action, path, to }) {
  if (!root || root === parse(root).root || (await realpath(root)) !== root)
    throw Error('Unsupported workspace')
  const parts = check(path)
  await inspect(root, parts.slice(0, -1))
  const source = join(root, ...parts)
  if (action === 'file') return writeFile(source, '', { flag: 'wx' })
  if (action === 'folder') return mkdir(source)
  const { info } = await inspect(root, parts)
  if (action === 'delete') {
    const bin = join(root, trash)
    const created = await mkdir(bin, { recursive: true, mode: 0o700 })
    await inspect(root, [trash])
    if (created) await writeFile(join(bin, '.gitignore'), '*\n', { flag: 'wx' })
    const dir = await mkdtemp(join(bin, 'removed-'))
    return rename(source, join(dir, basename(source)))
  }
  if (!['move', 'copy'].includes(action)) throw Error('Unknown action')
  const target = check(to)
  await inspect(root, target.slice(0, -1))
  if (
    info.isDirectory() &&
    to.toLowerCase().startsWith(path.toLowerCase() + '/')
  )
    throw Error('Cannot place directory inside itself')
  const destination = join(root, ...target)
  await vacant(destination)
  if (action === 'move') return rename(source, destination)
  return duplicate(source, destination, info)
}
