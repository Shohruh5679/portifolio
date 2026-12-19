import { expect, test } from '@playwright/test'

test('language choice translates content, keeps filters, and survives a reload', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('portfolio-language', 'en'))
  await page.reload()

  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.getByRole('button', { name: 'O‘zbekcha' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'uz')
  await expect(page.getByRole('heading', { name: 'Raqamli yechimlar yarataman.' })).toBeVisible()
  await expect(page.locator('.service-card').first()).toContainText('700 000 so‘m')

  await page.getByRole('button', { name: 'Mobil', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(2)
  await page.getByRole('button', { name: 'Русский' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
  await expect(page.getByRole('button', { name: 'Мобильные', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.project-card')).toHaveCount(2)

  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
  await expect(page.getByRole('heading', { name: 'Создаю полезные цифровые решения.' })).toBeVisible()
  await page.getByRole('button', { name: 'English' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { name: 'I build digital things that work.' })).toBeVisible()

  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})
