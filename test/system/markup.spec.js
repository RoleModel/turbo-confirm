// @ts-check
import { test, expect } from '@playwright/test'

test('markup in data attributes', async ({ page }) => {
  await page.goto('/confirms/markup')

  const markup = '<img src="x" onerror="document.body.dataset.injected = true">'

  await page.getByRole('button', { name: 'As Text' }).click()

  await expect(page.locator('#confirm-title')).toHaveText(markup)
  await expect(page.locator('#confirm-body')).toHaveText(markup)
  await expect(page.locator('#confirm-accept')).toHaveText(markup)
  await expect(page.locator('body')).not.toHaveAttribute('data-injected')

  await page.locator('#confirm-cancel').click()
  await expect(page.locator('#confirm-body')).toHaveText('This action cannot be undone.')

  await page.getByRole('button', { name: 'As HTML' }).click()

  await expect(page.locator('#confirm-body strong')).toHaveText('permanent')
})
