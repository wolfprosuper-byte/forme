import { expect, type Locator, type Page } from '@playwright/test'
import { BasePage } from './base.page'

export class MobileNavigation extends BasePage {
  readonly menuButton: Locator
  readonly dialog: Locator

  constructor(page: Page) {
    super(page)
    this.menuButton = page.getByRole('button', { name: 'Menu', exact: true })
    this.dialog = page.getByRole('dialog', { name: 'Mobile navigation', exact: true })
  }

  async open(): Promise<void> {
    await this.menuButton.click()
    await expect(this.dialog).toBeVisible()
  }

  async follow(label: string): Promise<void> {
    await this.dialog.getByRole('link', { name: label, exact: true }).click()
  }

  async expectRemovedImmediately(): Promise<void> {
    expect(await this.dialog.count()).toBe(0)
    await expect(this.page.locator('body')).not.toHaveCSS('overflow', 'hidden')
  }
}
