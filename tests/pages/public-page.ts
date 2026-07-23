import { expect, type Page } from '@playwright/test'
import { BasePage } from './base.page'

export class PublicPage extends BasePage {
  constructor(page: Page) {
    super(page)
  }

  async expectLoaded(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\?.*)?$`))
    await expect(this.page.locator('main')).toBeVisible()
    await expect(this.page.getByText('404: NOT_FOUND')).toHaveCount(0)
  }

  async expectNoHorizontalOverflow(): Promise<void> {
    const viewport = await this.page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }))

    expect(viewport.scrollWidth).toBeLessThanOrEqual(viewport.clientWidth + 1)
  }
}
