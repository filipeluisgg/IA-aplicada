import { execFileSync, spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const nextBin = fileURLToPath(new URL('../node_modules/next/dist/bin/next', import.meta.url))

let server

function getFreePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer()
    probe.once('error', reject)
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address()
      probe.close(() => resolve(port))
    })
  })
}

async function waitForServer(url, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error('O servidor encerrou antes de ficar pronto.')
    try {
      await fetch(url)
      return
    } catch {
      await new Promise((r) => setTimeout(r, 250))
    }
  }
  throw new Error(`O servidor não respondeu em ${timeoutMs}ms: ${url}`)
}

export async function setup({ provide }) {
  // O `next start` roda em produção e não carrega .env.development sozinho.
  process.loadEnvFile(new URL('../.env.development', import.meta.url))
  execFileSync('docker', ['compose', '--env-file', '.env.development', 'up', '-d', '--wait'], {
    cwd: root,
    stdio: 'inherit',
  })

  execFileSync(process.execPath, [nextBin, 'build'], { cwd: root, stdio: 'inherit' })

  const port = await getFreePort()
  const baseUrl = `http://127.0.0.1:${port}`

  server = spawn(process.execPath, [nextBin, 'start', '-p', String(port)], {
    cwd: root,
    stdio: 'inherit',
  })

  try {
    await waitForServer(baseUrl)
  } catch (error) {
    await teardown()
    throw error
  }

  provide('baseUrl', baseUrl)
}

export async function teardown() {
  if (!server || server.exitCode !== null) return
  const exited = new Promise((resolve) => server.once('exit', resolve))
  server.kill('SIGTERM')
  const timer = setTimeout(() => server.kill('SIGKILL'), 5_000)
  await exited
  clearTimeout(timer)
}
