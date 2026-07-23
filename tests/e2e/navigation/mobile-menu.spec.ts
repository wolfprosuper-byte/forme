import { expect, test } from '@playwright/test'
import { MobileNavigation } from '../../pages/mobile-navigation'

const destinations = [
  { label: 'Products', path: '/collection' },
  { label: 'Projects', path: '/projects' },
  { label: 'Materials', path: '/materials' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

test.describe('mobile navigation', () => {
  test.beforeEach(async ({ isMobile, page }) => {
    test.skip(!isMobile, 'Mobile navigation is only rendered at the mobile breakpoint')
    await page.goto('/')
  })

  for (const destination of destinations) {
    test(`removes the menu immediately when navigating to ${destination.label}`, async ({ page }) => {
      const navigation = new MobileNavigation(page)

      await navigation.open()
      await navigation.follow(destination.label)

      await expect(page).toHaveURL(destination.path)
      await navigation.expectRemovedImmediately()
    })
  }

  test('removes the menu during browser back navigation', async ({ page }) => {
    const navigation = new MobileNavigation(page)
    await page.goto('/projects')
    await navigation.open()

    await page.goBack()

    await expect(page).toHaveURL('/')
    await navigation.expectRemovedImmediately()
  })

  test('stays reliable through repeated route changes', async ({ page }) => {
    const navigation = new MobileNavigation(page)

    for (const destination of [...destinations, ...destinations]) {
      await navigation.open()
      await navigation.follow(destination.label)
      await expect(page).toHaveURL(destination.path)
      await navigation.expectRemovedImmediately()
    }
  })
})
