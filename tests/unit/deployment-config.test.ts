import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

type VercelConfig = {
  rewrites?: Array<{
    source?: string
    destination?: string
  }>
}

describe('Vercel SPA routing', () => {
  it('rewrites deep links to the Vite entry point', () => {
    const configPath = resolve(process.cwd(), 'vercel.json')
    const config = JSON.parse(readFileSync(configPath, 'utf8')) as VercelConfig

    expect(config.rewrites).toContainEqual({
      source: '/(.*)',
      destination: '/index.html',
    })
  })
})
