import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const viteBin = fileURLToPath(
  new URL('../node_modules/vite/bin/vite.js', import.meta.url),
)

const viteArgs = [
  viteBin,
  '--host',
  '127.0.0.1',
  '--port',
  '4173',
  '--strictPort',
]

let child
let stopping = false
let restartTimer

function startVite() {
  console.log('[dev-server] Starting site at http://127.0.0.1:4173')

  child = spawn(process.execPath, viteArgs, {
    cwd: fileURLToPath(new URL('..', import.meta.url)),
    stdio: 'inherit',
    env: process.env,
  })

  child.once('error', (error) => {
    console.error('[dev-server] Failed to start Vite:', error.message)
  })

  child.once('exit', (code, signal) => {
    child = undefined

    if (stopping) return

    const reason = signal ? `signal ${signal}` : `code ${code ?? 'unknown'}`
    console.error(`[dev-server] Vite stopped (${reason}); restarting in 1 second...`)
    restartTimer = setTimeout(startVite, 1000)
  })
}

function stop() {
  if (stopping) return
  stopping = true
  clearTimeout(restartTimer)

  if (child && !child.killed) {
    child.kill('SIGTERM')
  }
}

process.once('SIGINT', stop)
process.once('SIGTERM', stop)
process.once('SIGHUP', stop)

startVite()
