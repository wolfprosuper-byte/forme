import { expect, test } from '@playwright/test'
import { CatalogPage } from '../../pages/catalog.page'

test.describe('mobile catalog filters', () => {
  test.beforeEach(async ({ isMobile, page }) => {
    test.skip(!isMobile, 'The bottom-sheet filters are only rendered below the desktop breakpoint')
    const catalog = new CatalogPage(page)
    await catalog.goto()
  })

  test('keeps the page position and browser history stable while changing the price', async ({ page }) => {
    const catalog = new CatalogPage(page)
    const startScroll = await page.evaluate(async () => {
      const previousBehavior = document.documentElement.style.scrollBehavior
      document.documentElement.style.scrollBehavior = 'auto'
      window.scrollTo(0, 160)
      await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()))
      document.documentElement.style.scrollBehavior = previousBehavior
      return window.scrollY
    })
    const startHistoryLength = await page.evaluate(() => window.history.length)

    expect(startScroll).toBeGreaterThan(0)
    await catalog.openFilters()
    const openedScroll = await page.evaluate(() => window.scrollY)
    expect(Math.abs(openedScroll - startScroll)).toBeLessThanOrEqual(8)

    await catalog.lowerPriceOneStep()
    expect(await page.evaluate(() => window.history.length)).toBe(startHistoryLength)
    await expect(catalog.filtersDialog).toBeVisible()

    const lockedScroll = await page.evaluate(() => window.scrollY)
    expect(Math.abs(lockedScroll - startScroll)).toBeLessThanOrEqual(8)
    await catalog.closeFilters()
    const endScroll = await catalog.waitForWindowScrollToSettle()
    expect(Math.abs(endScroll - startScroll)).toBeLessThanOrEqual(8)
  })

  test('uses unique control ids and fits inside the mobile viewport', async ({ page }) => {
    const catalog = new CatalogPage(page)
    await catalog.openFilters()

    const ids = await page.locator('[id]').evaluateAll((elements) => elements.map((element) => element.id))
    expect(new Set(ids).size).toBe(ids.length)

    const viewport = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }))
    expect(viewport.scrollWidth).toBeLessThanOrEqual(viewport.clientWidth + 1)
    const sliderBox = await catalog.priceSlider().boundingBox()
    expect(sliderBox?.height).toBeGreaterThanOrEqual(44)
  })
})

test.describe('desktop catalog filters', () => {
  test.beforeEach(async ({ isMobile, page }) => {
    test.skip(Boolean(isMobile), 'The sidebar filters are only visible at the desktop breakpoint')
    await new CatalogPage(page).goto()
  })

  test('stages changes until Apply, then filters and scrolls to the top', async ({ page }) => {
    const catalog = new CatalogPage(page)
    const priceScroll = await catalog.dragDesktopPriceLower()

    expect(priceScroll.before).toBeGreaterThan(0)
    await expect(page).not.toHaveURL(/(?:\?|&)max=\d+(?:&|$)/)
    expect(Math.abs(priceScroll.after - priceScroll.before)).toBeLessThanOrEqual(8)

    const startScroll = await page.evaluate(() => window.scrollY)
    await catalog.selectDesktopCollection('Contour')
    await expect(page).not.toHaveURL(/(?:\?|&)collection=Contour(?:&|$)/)
    expect(Math.abs(await page.evaluate(() => window.scrollY) - startScroll)).toBeLessThanOrEqual(8)

    await catalog.applyDesktopFilters()
    await expect(page).toHaveURL(/(?:\?|&)max=\d+(?:&|$)/)
    await expect(page).toHaveURL(/(?:\?|&)collection=Contour(?:&|$)/)
    expect(await catalog.waitForWindowScrollToSettle()).toBeLessThanOrEqual(8)
  })
})
