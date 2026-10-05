import { expect, test } from '@playwright/test'

test('3D rendering animates, pauses offscreen and stops for reduced motion', async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const scene = page.locator('.scene-renderer')
  await expect(scene).toHaveAttribute('data-scene', 'animated', {
    timeout: 15_000,
  })
  const frame = () =>
    scene.getAttribute('data-frame').then((value) => Number(value))
  const initial = await frame()
  await expect.poll(frame).toBeGreaterThan(initial)

  await page.locator('#projects .project-card').first().scrollIntoViewIfNeeded()
  await expect(page.locator('#projects .project-card').first()).toHaveClass(
    /is-visible/,
  )
  if (!isMobile) {
    await page.locator('#projects .project-card').first().hover()
    await expect(page.locator('#projects .project-card').first()).toHaveClass(
      /pointer-active/,
    )
  }
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await expect(scene).toHaveAttribute('data-scene', 'paused')
  const paused = await frame()
  await page.waitForTimeout(200)
  expect(await frame()).toBe(paused)

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.evaluate(() => window.scrollTo(0, 0))
  await expect(scene).toHaveAttribute('data-scene', 'still')
  const still = await frame()
  await page.waitForTimeout(200)
  expect(await frame()).toBe(still)
  await expect(page.locator('.cursor-glow')).toBeHidden()
})

test('WebGL-unavailable devices keep a visible SVG and working navigation', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (...args) {
      if (args[0] === 'webgl2') return null
      return Reflect.apply(original, this, args)
    } as typeof original
  })
  await page.goto('/')
  await expect(page.locator('.scene-fallback .orb-svg')).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Engineering intelligence.' }),
  ).toBeVisible()
  await page.getByRole('link', { name: 'Explore work' }).click()
  await expect(page).toHaveURL(/#projects$/)
  await expect(page.locator('.project-card')).toHaveCount(6)
})
