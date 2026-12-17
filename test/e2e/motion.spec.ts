import { test, expect } from '@playwright/test'
test('слайдер переключается с клавиатуры, переход не повторяется на якоре', async ({ page }) => {
  await page.goto('/')
  const next = page.getByLabel('Следующее предложение')
  await next.focus()
  await next.press('Enter')
  await expect(page.locator('.promo__second')).toBeVisible()
  await page.locator('.promo .action').click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('14 Pro Max')
  await page.goBack()
  await expect(page.locator('.promo__name')).toBeVisible()
})
test('уменьшение движения отключает анимацию', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.promo__stage')).toHaveCSS('animation-name', 'none')
})
