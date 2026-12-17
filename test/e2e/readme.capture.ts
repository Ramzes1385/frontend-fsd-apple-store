import { test, expect } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'

/** Дожидается шрифтов и декодирования изображений в видимой области страницы. */
async function waitForAssets(): Promise<void> {
  await document.fonts.ready
  for (const font of document.fonts) {
    if (font.status === 'error') throw new Error('Не загружен шрифт ' + font.family)
  }

  const pending: Promise<void>[] = []
  for (const image of document.images) {
    const bounds = image.getBoundingClientRect()
    const inView = bounds.top < innerHeight && bounds.bottom > 0
    if (inView && bounds.left < innerWidth && bounds.right > 0) {
      const decoded = image.decode()
      pending.push(decoded)
    }
  }

  await Promise.all(pending)
}

test('сохраняет первый экран главной страницы для README', async ({ page }, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  const response = await page.goto('./')
  const success = response?.ok()
  expect(success).toBe(true)

  const heading = page.getByRole('heading', { level: 1 })
  await expect(heading).toBeVisible()
  await expect(heading).toHaveText(/\S/)
  await page.evaluate(waitForAssets)

  const screenshot = await page.screenshot({ animations: 'disabled', scale: 'css' })
  const overflow = await page.evaluate(() => {
    const root = document.documentElement
    return root.scrollWidth - root.clientWidth
  })
  expect(overflow).toBeLessThanOrEqual(0)
  expect(errors).toEqual([])

  await mkdir('docs/images', { recursive: true })
  await writeFile(`docs/images/${testInfo.project.name}.png`, screenshot)
})
