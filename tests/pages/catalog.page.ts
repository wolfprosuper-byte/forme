import { expect, type Locator, type Page } from '@playwright/test'
import { BasePage } from './base.page'

export class CatalogPage extends BasePage {
  readonly filtersButton: Locator
  readonly filtersDialog: Locator
  readonly desktopFilters: Locator

  constructor(page: Page) {
    super(page)
    this.filtersButton = page.locator('.catalog-header').getByRole('button', { name: 'Filters', exact: true })
    this.filtersDialog = page.getByRole('dialog', { name: 'Filters', exact: true })
    this.desktopFilters = page.getByRole('complementary', { name: 'Filters', exact: true })
  }

  async goto(): Promise<void> {
    await this.navigate('/collection')
    await expect(this.page.getByRole('heading', { name: 'Living room furniture', level: 1 })).toBeVisible()
  }

  async openFilters(): Promise<void> {
    await this.filtersButton.click()
    await expect(this.filtersDialog).toBeVisible()
  }

  priceSlider(): Locator {
    return this.filtersDialog.getByRole('slider')
  }

  desktopPriceSlider(): Locator {
    return this.desktopFilters.getByRole('slider')
  }

  async lowerPriceOneStep(): Promise<void> {
    const slider = this.priceSlider()
    await slider.focus()
    await slider.press('ArrowLeft')
    await expect(this.page).toHaveURL(/(?:\?|&)max=6900(?:&|$)/)
  }

  async closeFilters(): Promise<void> {
    await this.filtersDialog.getByRole('button', { name: 'Close', exact: true }).click()
    await expect(this.filtersDialog).toBeHidden()
  }

  async waitForWindowScrollToSettle(): Promise<number> {
    return this.page.evaluate(() => new Promise<number>((resolve) => {
      let previous = window.scrollY
      let stableFrames = 0
      let frameCount = 0

      const check = () => {
        const current = window.scrollY
        stableFrames = current === previous ? stableFrames + 1 : 0
        previous = current
        frameCount += 1

        if (stableFrames >= 8 || frameCount >= 180) {
          resolve(current)
          return
        }

        window.requestAnimationFrame(check)
      }

      window.requestAnimationFrame(check)
    }))
  }
}
