import { test, expect, type Page } from '@playwright/test'

/**
 * Собирает ошибки страницы и загрузки ресурсов.
 * @param page - Вкладка браузера для наблюдения.
 */
function trackIssues(page: Page) {
  const issues: string[] = []
  const resources = ['image', 'stylesheet', 'font', 'script']

  page.on('pageerror', (error) => issues.push(error.message))
  page.on('requestfailed', (request) => {
    const url = request.url()
    issues.push('Не загружен ' + url)
  })

  page.on('response', (response) => {
    const status = response.status()
    const url = response.url()

    if (status >= 400) {
      issues.push(status + ' ' + url)
      return
    }

    const request = response.request()
    const type = request.resourceType()
    const headers = response.headers()
    const html = headers['content-type']?.includes('text/html')

    if (html && resources.includes(type)) {
      issues.push('Вместо ресурса получен HTML ' + url)
    }
  })

  return issues
}

test('поиск, избранное и заказ с проверкой полей', async ({ page }) => {
  const issues = trackIssues(page)
  await page.goto('/')
  const search = page.getByRole('searchbox')
  await search.fill('14 Pro Max 128')
  await page.locator('.header__results a').first().click()
  await expect(page).toHaveURL(/product\/14-pro-max-128/)
  await page
    .locator('.product__main')
    .getByRole('button', { name: 'В избранное', exact: true })
    .click()
  await page
    .locator('.product__main')
    .getByRole('button', { name: 'В корзину', exact: true })
    .click()
  const modal = page.getByRole('dialog')
  await expect(modal).toContainText('Добавлен в корзину')
  await modal.getByText('Оформить заказ').click()
  await modal.getByLabel('Увеличить количество').click()
  await expect(modal).toContainText('275 800 ₽')
  await modal.getByRole('button', { name: 'Оформить заказ' }).click()
  await expect(modal.getByRole('alert')).toHaveCount(3)
  await modal.getByLabel('Способ доставки').selectOption({ label: 'Самовывоз' })
  await modal.getByLabel('Электронная почта').fill('client@example.com')
  await modal.getByLabel('Ваш телефон').fill('89991234567')
  await modal.getByRole('button', { name: 'Оформить заказ' }).click()
  await expect(modal).toContainText('Заказ сформирован')
  await page.keyboard.press('Escape')
  await expect(modal).toHaveCount(0)
  await page.getByRole('link', { name: 'Избранное' }).click()
  await expect(page).toHaveURL(/catalog\/favorites$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Избранное')
  await page.reload()
  await expect(page.locator('.card')).toHaveCount(1)
  expect(issues).toEqual([])
})
test('прямой вход и восстановление после ошибки адреса', async ({ page }) => {
  await page.goto('/not-here')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ошибка 404')
  await page.getByText('Вернуться на главную').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('купить iPhone в Москве')
})
for (const width of [320, 390, 768, 1024, 1100, 1200, 1440]) {
  test('витрина без переполнения ' + width, async ({ page }) => {
    const issues = trackIssues(page)
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.locator('.promo__image')).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
    const icon = page.locator('.brand svg')
    const iconWidth = await icon.evaluate((node) => node.getBoundingClientRect().width)
    expect(iconWidth).toBeGreaterThan(0)
    await expect(page.locator('.card')).toHaveCount(20)
    await page.locator('.home__mail').scrollIntoViewIfNeeded()
    await page.getByText('подписаться', { exact: true }).click()
    await expect(page.getByRole('alert')).toContainText('Введите телефон')
    expect(issues).toEqual([])
  })
}
test('каталог и фильтр на сенсорном экране', async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 320, height: 640 },
    hasTouch: true,
    isMobile: true,
  })
  await page.goto('/')
  await page.locator('.header__tabs button').first().tap()
  await page.locator('.header__panel').getByText('iPhone', { exact: true }).tap()
  await page.getByText('512 ГБ', { exact: true }).tap()
  await expect(page.locator('.card')).toHaveCount(4)
  await page.close()
})
test('сравнение двух выбранных товаров и удаление из списка', async ({ page }) => {
  await page.goto('/')
  const buttons = page.getByRole('button', { name: 'Сравнить', exact: true })
  await buttons.nth(0).click()
  await buttons.nth(1).click()
  await page.getByRole('link', { name: 'Сравнение', exact: true }).click()
  const comparison = page.getByRole('table')
  await expect(comparison).toContainText('128 ГБ')
  await expect(comparison).toContainText('256 ГБ')
  await buttons.first().click()
  await expect(comparison.locator('tbody tr')).toHaveCount(1)
})
test('мобильный поиск и заявка на отсутствующий товар', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Поиск', exact: true }).click()
  const input = page.getByRole('searchbox')
  await expect(input).toBeFocused()
  await input.fill('13 mini')
  await input.press('Enter')
  await page.locator('.catalog').getByText('Сообщить о поступлении').click()
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('Ваш телефон').fill('89990000000')
  await dialog.getByRole('button', { name: 'Оставить заявку' }).click()
  await expect(dialog).toContainText('Заявка заполнена')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
})
test('обратный звонок сохраняет ввод при ошибке и возвращает фокус', async ({ page }) => {
  await page.goto('/')
  const call = page.getByText('Вам перезвонить?', { exact: true })
  await call.click()
  const modal = page.getByRole('dialog')
  const phone = modal.getByLabel('Ваш телефон')
  await phone.fill('89991')
  await modal.getByText('Оставить заявку').click()
  await expect(phone).toHaveValue('+7 (999) 1')
  await expect(phone).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(call).toBeFocused()
})
