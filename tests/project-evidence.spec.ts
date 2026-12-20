import { expect, test } from '@playwright/test'

test('verified project images, case studies and the Xiva Bron demo are available', async ({ page, request }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('portfolio-language', 'en'))
  await page.reload()

  const heritage = page.locator('.project-card').filter({ hasText: 'Heritage Voice' })
  const booking = page.locator('.project-card').filter({ hasText: 'Xiva Bron' })
  for (const card of [heritage, booking]) {
    const image = card.locator('.project-preview img')
    await image.scrollIntoViewIfNeeded()
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0)
  }

  await expect(heritage.locator('figcaption')).toContainText('admin preview')
  await booking.getByText('Read case study').click()
  await expect(booking.locator('.case-study')).toContainText('Reservations stay on that device')
  await page.getByRole('button', { name: 'Frontend', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(1)
  await page.getByRole('button', { name: 'All', exact: true }).click()

  const demoLink = booking.getByRole('link', { name: 'Open interactive demo' })
  await expect(demoLink).toHaveAttribute('href', './demos/xiva-bron/index.html')
  const demo = await request.get('/demos/xiva-bron/index.html')
  expect(demo.ok()).toBe(true)
  expect(await demo.text()).toContain('Xiva Bron')
  const demoPage = await page.context().newPage()
  await demoPage.goto('/demos/xiva-bron/index.html')
  await expect(demoPage.getByRole('heading', { name: /Sevimli joyingizni/ })).toBeVisible()
  await expect(demoPage.locator('#resultCount')).not.toBeEmpty()
  await demoPage.close()

  await page.getByRole('button', { name: 'O‘zbekcha' }).click()
  await expect(booking.locator('.case-study')).toContainText('Bron so‘rovlari faqat shu qurilmada')
  await page.getByRole('button', { name: 'Русский' }).click()
  await expect(booking.locator('.case-study')).toContainText('Заявки хранятся только на устройстве')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})
