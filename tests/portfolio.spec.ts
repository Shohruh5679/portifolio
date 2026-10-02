import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
})

test('page and project dialog pass automated accessibility checks', async ({
  page,
}) => {
  const scan = () =>
    new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze()
  expect((await scan()).violations).toEqual([])
  await page
    .getByRole('button', { name: 'View Restaurant POS details' })
    .click()
  expect((await scan()).violations).toEqual([])
})

test('renders all content without runtime errors or horizontal overflow', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.reload()
  await expect(
    page.getByRole('heading', { name: /Building the future with AI & Code/ }),
  ).toBeVisible()
  await expect(page.locator('.project-card')).toHaveCount(6)
  await expect(page.locator('.skill-card')).toHaveCount(4)
  await expect(page.locator('.timeline-item')).toHaveCount(6)
  await expect(page.locator('.achievement')).toHaveCount(6)
  await expect(page.getByRole('link', { name: 'View GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/Shohruh5679',
  )
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true)
  expect(errors).toEqual([])
})

test('filters projects and opens accessible details with keyboard dismissal', async ({
  page,
}) => {
  await page.getByRole('button', { name: 'AI / ML', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(3)
  const opener = page.getByRole('button', {
    name: 'View AI Teacher Xorazm details',
  })
  await opener.click()
  const modal = page.getByRole('dialog')
  await expect(modal).toBeVisible()
  await expect(
    modal.getByRole('heading', { name: 'AI Teacher Xorazm' }),
  ).toBeVisible()
  await expect(
    modal.getByRole('button', { name: 'GitHub', exact: true }),
  ).toBeDisabled()
  await expect(modal.getByRole('button', { name: 'Live Demo' })).toBeDisabled()
  await expect(
    page.getByRole('button', { name: 'Close project details' }),
  ).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(
    page.getByRole('button', { name: 'Close project details' }),
  ).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(modal).not.toBeVisible()
  await expect(opener).toBeFocused()
  await page.getByRole('button', { name: /All projects/ }).click()
  await expect(page.locator('.project-card')).toHaveCount(6)
  await page
    .getByRole('button', { name: 'View Restaurant POS details' })
    .click()
  await expect(
    page.getByRole('dialog').getByText('Stock management', { exact: true }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Close project details' }).click()
  await page.getByRole('button', { name: 'Telegram', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(1)
})

test('validates and acknowledges the demo contact form without sending data', async ({
  page,
}) => {
  const externalWrites: string[] = []
  page.on('request', (request) => {
    if (request.method() !== 'GET') externalWrites.push(request.url())
  })
  await page.getByRole('textbox', { name: 'Your name' }).fill('Test Visitor')
  await page
    .getByRole('textbox', { name: 'Email address' })
    .fill('visitor@example.com')
  await page
    .getByRole('textbox', { name: 'Your idea' })
    .fill('A thoughtful AI idea.')
  await page.getByRole('button', { name: 'Send Message' }).click()
  await expect(page.getByRole('status')).toHaveText(
    'Thanks! This demo form is currently frontend-only.',
  )
  expect(externalWrites).toEqual([])
  await page.getByRole('button', { name: 'Dismiss notification' }).click()
  await expect(page.getByRole('status')).toBeEmpty()
})

test('navigation follows sections and mobile menu closes after selection', async ({
  page,
  isMobile,
}) => {
  if (isMobile) {
    await page.getByRole('button', { name: 'Open menu' }).click()
    await expect(
      page.getByRole('button', { name: 'Close menu' }),
    ).toHaveAttribute('aria-expanded', 'true')
    await page
      .getByRole('navigation', { name: 'Mobile navigation' })
      .getByRole('link', { name: 'Projects' })
      .click()
    await expect(
      page.getByRole('navigation', { name: 'Mobile navigation' }),
    ).not.toBeVisible()
    await expect(page).toHaveURL(/#projects$/)
    await page.getByRole('button', { name: 'Open menu' }).click()
    await expect(
      page
        .getByRole('navigation', { name: 'Mobile navigation' })
        .getByRole('link', { name: 'Projects' }),
    ).toHaveAttribute('aria-current', 'location')
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused()
  } else {
    const link = page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Projects' })
    await link.click()
    await expect(page).toHaveURL(/#projects$/)
    await expect(link).toHaveAttribute('aria-current', 'location')
  }
})

test('respects reduced motion and fits narrow, tablet and desktop widths', async ({
  page,
}) => {
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      `overflow at ${width}px`,
    ).toBe(true)
  }
  expect(
    await page
      .locator('.orb-svg')
      .first()
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe('none')
})
