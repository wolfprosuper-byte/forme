import { expect, test } from '@playwright/test'
import { PublicPage } from '../../pages/public-page'

const publicRoutes = [
  '/',
  '/collection',
  '/product/alto-modular-sofa',
  '/projects',
  '/projects/tiergarten-residence',
  '/materials',
  '/about',
  '/contact',
]

test.describe('public SPA routes', () => {
  for (const route of publicRoutes) {
    test(`loads ${route} directly without a platform 404`, async ({ page }) => {
      const publicPage = new PublicPage(page)

      const response = await publicPage.page.goto(route)

      expect(response?.status(), `${route} should return a successful document response`).toBe(200)
      await publicPage.expectLoaded(route)
      await publicPage.expectNoHorizontalOverflow()
    })
  }
})
