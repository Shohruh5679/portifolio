import { expect, test } from '@playwright/test'

test('hero cards move in 3D without covering the cursor or scroll link', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')

  const visual = page.locator('.hero-visual')
  await visual.scrollIntoViewIfNeeded()
  await expect(visual).toHaveAttribute('data-motion', 'running')

  const motion = await page.evaluate(() => {
    const card = document.querySelector<HTMLElement>('.float-bottom')!
    const cursor = document.querySelector<HTMLElement>('.cursor-block')!
    const window = document.querySelector<HTMLElement>('.code-window')!
    const cue = document.querySelector<HTMLElement>('.scroll-cue')!
    const orbit = card.getAnimations()[0]
    const tilt = window.getAnimations()[0]
    const originalOrbitTime = orbit.currentTime
    const originalTiltTime = tilt.currentTime
    let minCursorGap = Infinity
    let cursorOverlaps = false
    let cueOverlaps = false
    const positions: number[] = []

    for (let cardTime = 0; cardTime <= 11000; cardTime += 1000) {
      orbit.currentTime = cardTime
      positions.push(card.getBoundingClientRect().left)
      for (let windowTime = 0; windowTime <= 10000; windowTime += 2500) {
        tilt.currentTime = windowTime
        const cardRect = card.getBoundingClientRect()
        const cursorRect = cursor.getBoundingClientRect()
        const cueRect = cue.getBoundingClientRect()
        minCursorGap = Math.min(minCursorGap, cardRect.top - cursorRect.bottom)
        cursorOverlaps ||= cardRect.left < cursorRect.right && cardRect.right > cursorRect.left && cardRect.top < cursorRect.bottom && cardRect.bottom > cursorRect.top
        cueOverlaps ||= cardRect.left < cueRect.right && cardRect.right > cueRect.left && cardRect.top < cueRect.bottom && cardRect.bottom > cueRect.top
      }
    }

    orbit.currentTime = originalOrbitTime
    tilt.currentTime = originalTiltTime
    return { minCursorGap, cursorOverlaps, cueOverlaps, horizontalTravel: Math.max(...positions) - Math.min(...positions) }
  })

  expect(motion.cursorOverlaps).toBe(false)
  expect(motion.cueOverlaps).toBe(false)
  expect(motion.minCursorGap).toBeGreaterThan(8)
  expect(motion.horizontalTravel).toBeGreaterThan(8)

  await page.locator('.footer').scrollIntoViewIfNeeded()
  await expect(visual).toHaveAttribute('data-motion', 'paused')
  await expect.poll(() => visual.locator('.float-bottom').evaluate((element) => getComputedStyle(element).animationPlayState)).toBe('paused')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(() => visual.locator('.float-bottom').evaluate((element) => getComputedStyle(element).animationName)).toBe('none')
  await expect.poll(() => visual.locator('.code-window').evaluate((element) => getComputedStyle(element).animationName)).toBe('none')
})
