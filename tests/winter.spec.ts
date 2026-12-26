import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('snow can be stopped with the keyboard and the choice survives a reload', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const canvas = page.locator('.winter-snow')
  await expect(canvas).toBeVisible()
  const stop = page.getByRole('button', { name: 'Turn snow off' })
  await expect(stop).toHaveAttribute('aria-pressed', 'true')
  await stop.focus()
  await page.keyboard.press('Enter')
  await expect(canvas).toBeHidden()
  await expect(
    page.getByRole('button', { name: 'Turn snow on' }),
  ).toHaveAttribute('aria-pressed', 'false')
  await page.reload()
  await expect(canvas).toBeHidden()
  await page.getByRole('button', { name: 'Turn snow on' }).click()
  await expect(canvas).toBeVisible()
})

test('system reduced-motion preference prevents snowfall even after a prior opt-in', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => localStorage.setItem('portfolio-snow', 'on'))
  await page.goto('/')
  await expect(page.locator('.winter-snow')).toBeHidden()
  await expect(
    page.getByRole('button', { name: 'Motion reduced' }),
  ).toBeDisabled()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(page.locator('.winter-snow')).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.winter-snow')).toBeHidden()
})

test('snow does not intercept project filters, navigation or project notes', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  expect(
    await page
      .locator('.winter-snow')
      .evaluate((el) => getComputedStyle(el).pointerEvents),
  ).toBe('none')
  await page.getByRole('link', { name: 'Explore my work' }).click()
  await expect(page).toHaveURL(/#projects$/)
  await page.getByRole('button', { name: 'Backend', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(3)
  const project = page
    .locator('.project-card')
    .filter({ hasText: 'Karvonboshi' })
  await project.locator('summary').click()
  await expect(project.locator('.case-study')).toHaveAttribute('open', '')
  await expect(project.locator('dd').first()).toContainText('Freight')
  await page.getByRole('button', { name: 'All', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(9)
  await expect(page.locator('.case-study')).toHaveCount(9)
})

test('winter control is accessible, translated and does not create mobile overflow', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const result = await new AxeBuilder({ page })
    .include('.winter-toggle')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze()
  expect(result.violations).toEqual([])
  await page.getByRole('button', { name: 'O‘zbekcha' }).click()
  await expect(
    page.getByRole('button', { name: 'Qorni o‘chirish' }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Русский' }).click()
  await expect(
    page.getByRole('button', { name: 'Выключить снег' }),
  ).toBeVisible()
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      `overflow at ${width}px`,
    ).toBe(true)
  }
})
