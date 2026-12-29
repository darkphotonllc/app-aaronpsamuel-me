import { expect, test } from '@playwright/test'

test('pages render and navigate without external requests', async ({ page, baseURL }, testInfo) => {
  const unexpectedRequests: string[] = []
  const errors: string[] = []
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== new URL(baseURL!).origin || ['fetch', 'xhr'].includes(request.resourceType())) unexpectedRequests.push(request.url())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  for (const [label, path] of [['About', '/about'], ['Projects', '/projects'], ['Contact', '/contact']] as const) {
    if (testInfo.project.name === 'mobile') {
      await expect(nav).toBeHidden()
      await page.getByRole('button', { name: 'Open navigation' }).click()
    }
    await nav.getByRole('link', { name: label }).click()
    await expect(page).toHaveURL(path)
    await page.reload()
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible()
  }
  await expect(page.getByRole('link', { name: 'admin@darkphotonit.io' })).toHaveAttribute('href', 'mailto:admin@darkphotonit.io')
  expect(unexpectedRequests).toEqual([])
  expect(errors).toEqual([])
})

test('external links are isolated, pages fit the viewport and unknown routes recover', async ({ page }) => {
  for (const path of ['/', '/about', '/projects', '/contact', '/missing']) {
    await page.goto(path)
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveCount(1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    for (const link of await page.locator('a[target="_blank"]').all()) {
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  }
  await expect(page.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/')
})
