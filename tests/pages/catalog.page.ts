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

  async dragDesktopPriceLower(): Promise<{ before: number; after: number }> {
    const slider = this.desktopPriceSlider()
    await slider.evaluate((element) => {
      const previousBehavior = document.documentElement.style.scrollBehavior
      const sliderTop = window.scrollY + element.getBoundingClientRect().top
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const targetScroll = Math.min(
        Math.max(sliderTop - Math.min(window.innerHeight * 0.3, 240), 1),
        maxScroll,
      )

      document.documentElement.style.scrollBehavior = 'auto'
      window.scrollTo(0, targetScroll)
      document.documentElement.style.scrollBehavior = previousBehavior
    })
    await this.page.evaluate(() => new Promise<void>((resolve) => {
      window.requestAnimationFrame(() => resolve())
    }))
    const before = await this.page.evaluate(() => window.scrollY)
    const box = await slider.boundingBox()
    expect(box).not.toBeNull()
    if (!box) return { before, after: before }

    const y = box.y + box.height / 2
    await this.page.mouse.move(box.x + box.width - 12, y)
    await this.page.mouse.down()
    await this.page.mouse.move(box.x + box.width * 0.68, y, { steps: 6 })
    await this.page.mouse.up()
    return { before, after: await this.page.evaluate(() => window.scrollY) }
  }

  async selectDesktopCollection(name: string): Promise<void> {
    const button = this.desktopFilters.getByRole('button', { name, exact: true })
    const box = await button.boundingBox()
    expect(box).not.toBeNull()
    if (!box) return
    await this.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  }

  async applyDesktopFilters(): Promise<void> {
    await this.desktopFilters.getByRole('button', { name: 'Apply', exact: true }).click()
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
