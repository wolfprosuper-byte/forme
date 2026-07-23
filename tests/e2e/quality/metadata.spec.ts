import { expect, test } from '@playwright/test'

test.describe('crawler metadata', () => {
  test('serves a valid robots.txt instead of the SPA document', async ({ request }) => {
    const response = await request.get('/robots.txt')
    const body = await response.text()

    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('text/plain')
    expect(body).toContain('User-agent: *')
    expect(body).toContain('Allow: /')
  })

  test('serves an XML sitemap', async ({ request }) => {
    const response = await request.get('/sitemap.xml')

    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('xml')
    await expect(response.text()).resolves.toContain('<urlset')
  })
})

test.describe('accessible controls', () => {
  test('includes the visible locale code in the switch accessible name', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('button', { name: 'EN — switch language to German' })).toBeVisible()
  })
})
