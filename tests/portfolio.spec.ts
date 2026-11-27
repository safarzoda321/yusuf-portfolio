import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFile } from 'node:fs/promises'

const languages = [
  { locale: 'ru', html: 'ru', phrase: 'За каждым интерфейсом — логика.', download: 'Скачать CV' },
  { locale: 'en', html: 'en', phrase: 'Behind every interface is logic.', download: 'Download CV' },
  { locale: 'tj', html: 'tg', phrase: 'Дар паси ҳар интерфейс мантиқ аст.', download: 'Боргирии CV' },
] as const

test('language switching updates content, URL, metadata and survives reopening', async ({ page }) => {
  await page.goto('/?lang=ru')
  for (const language of languages) {
    await page.getByRole('button', { name: language.locale.toUpperCase(), exact: true }).click()
    await expect(page.locator('html')).toHaveAttribute('lang', language.html)
    await expect(page).toHaveURL(new RegExp(`lang=${language.locale}`))
    await expect(page.getByRole('button', { name: language.locale.toUpperCase(), exact: true })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('.hero-description')).toContainText(language.phrase)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Yusuf Safarzoda/)
  }
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'tg')
  await expect(page).toHaveURL(/lang=tj/)
  await page.goto('/?lang=en')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('.hero-description')).toContainText('Behind every interface is logic.')
})

test('theme preference survives reload and changes accessible button name', async ({ page }) => {
  await page.goto('/?lang=en')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('mobile menu traps keyboard focus, closes with Escape and follows section links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/?lang=en')
  const trigger = page.getByRole('button', { name: 'Open menu', exact: true })
  await trigger.click()
  const dialog = page.getByRole('dialog')
  const close = dialog.getByRole('button', { name: 'Close menu' })
  await expect(dialog).toBeVisible()
  await expect(close).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(dialog.getByRole('link', { name: 'safarzoda321@icloud.com' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(close).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await trigger.click()
  await page.getByRole('dialog').getByRole('link', { name: /Projects/ }).click()
  await expect(dialog).toHaveCount(0)
  await expect(page).toHaveURL(/#projects$/)
  await expect(page.locator('#projects')).toBeFocused()
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden')
})

for (const language of languages) {
  test(`downloads a real ${language.locale.toUpperCase()} PDF CV`, async ({ page }) => {
    await page.goto(`/?lang=${language.locale}`)
    const link = page.locator('.hero-buttons a[download]')
    await expect(link).toHaveAttribute('href', `/cv/yusuf-safarzoda-${language.locale}.pdf`)
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()])
    expect(download.suggestedFilename()).toBe(`yusuf-safarzoda-${language.locale}.pdf`)
    expect(await download.failure()).toBeNull()
    const path = await download.path()
    expect(path).not.toBeNull()
    const bytes = await readFile(path!)
    expect(bytes.subarray(0, 5).toString()).toBe('%PDF-')
    expect(bytes.length).toBeGreaterThan(20_000)
    expect(bytes.subarray(-30).toString()).toContain('%%EOF')
  })
}

test('contact links are usable and copy actions put exact contacts on the clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/?lang=en')
  await expect(page.locator('#contact a[href="mailto:safarzoda321@icloud.com"]')).toHaveCount(2)
  await expect(page.getByRole('link', { name: '+992 980 79 79 79', exact: true })).toHaveAttribute('href', 'tel:+992980797979')
  await page.getByRole('button', { name: 'Copy email', exact: true }).click()
  await expect(page.locator('.toast')).toContainText('Copied: safarzoda321@icloud.com')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('safarzoda321@icloud.com')
  await page.getByRole('button', { name: 'Copy phone number', exact: true }).click()
  await expect(page.locator('.toast')).toContainText('Copied: +992 980 79 79 79')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('+992 980 79 79 79')
})

test('clipboard denial reports a useful error and keeps contacts available', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new DOMException('Denied', 'NotAllowedError') } } })
  })
  await page.goto('/?lang=en')
  await page.getByRole('button', { name: 'Copy email', exact: true }).click()
  await expect(page.locator('.toast')).toContainText('Could not copy. Select the contact and copy it manually.')
  await expect(page.getByRole('link', { name: 'safarzoda321@icloud.com', exact: true })).toBeVisible()
})

test('interactive editor switches files and produces the corresponding example output', async ({ page }) => {
  await page.goto('/?lang=en')
  await page.getByRole('button', { name: 'Run example', exact: true }).click()
  await expect(page.getByRole('status', { name: 'Example output' })).toContainText('Keep building.')
  await page.getByRole('button', { name: 'stack.py', exact: true }).click()
  await expect(page.getByRole('button', { name: 'stack.py', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.code-body')).toContainText('WebSocket')
  await page.getByRole('button', { name: 'Run example', exact: true }).click()
  await expect(page.getByRole('status', { name: 'Example output' })).toContainText('Django · DRF')
  await page.getByRole('button', { name: 'profile.py', exact: true }).click()
  await expect(page.getByRole('status', { name: 'Example output' })).toContainText('python profile.py')
})

test('project disclosure is keyboard operable and clearly distinguishes verified and unavailable code', async ({ page }) => {
  await page.goto('/?lang=en')
  const details = page.locator('.market-card details')
  await expect(details).not.toHaveAttribute('open')
  await details.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(details).toHaveAttribute('open', '')
  await expect(details).toContainText('Current settings use SQLite.')
  await expect(details).toContainText('JWT authentication and Swagger documentation')
  await expect(page.locator('.quiz-card')).toContainText('the GitHub URL returns 404')
  await expect(page.locator('.quiz-card')).toContainText('Stack and features unverified')
  const source = page.locator('.market-card a.project-link')
  await expect(source).toHaveAttribute('href', 'https://github.com/safarzoda321/exam-marketplace-for-shops')
  await expect(source).toHaveAttribute('rel', /noopener/)
})

for (const width of [320, 390, 768, 1440]) {
  for (const { locale } of languages) {
    test(`no horizontal overflow at ${width}px in ${locale.toUpperCase()}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(`/?lang=${locale}`)
      await page.evaluate(() => document.fonts.ready)
      await page.locator('.project-details summary').click()
      const measure = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }))
      expect(measure.document, JSON.stringify(measure)).toBeLessThanOrEqual(width)
      expect(measure.body, JSON.stringify(measure)).toBeLessThanOrEqual(width)
    })
  }
}

test('reduced motion disables cursor animation, smooth scroll, parallax and pointer-following effects', async ({ page }) => {
  await page.goto('/?lang=en')
  await expect(page.locator('.code-body')).toContainText('print(me.next_step())')
  const initial = await page.locator('.hero-code').evaluate(el => getComputedStyle(el).transform)
  await page.mouse.move(400, 280)
  await page.evaluate(() => window.scrollTo(0, 300))
  await expect.poll(() => page.locator('.hero-code').evaluate(el => getComputedStyle(el).transform)).toBe(initial)
  const motion = await page.evaluate(() => ({
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    cursor: getComputedStyle(document.querySelector('.code-cursor')!).animationName,
    pointer: (document.querySelector('.hero') as HTMLElement).style.getPropertyValue('--cursor-x'),
  }))
  expect(motion).toEqual({ scroll: 'auto', cursor: 'none', pointer: '' })
})

for (const theme of ['dark', 'light'] as const) {
  test(`WCAG A/AA automated accessibility checks in ${theme} theme`, async ({ page }) => {
    await page.goto('/?lang=en')
    if (theme === 'light') await page.getByRole('button', { name: 'Switch to light theme' }).click()
    await page.locator('.project-details summary').click()
    await page.evaluate(() => document.fonts.ready)
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations).toEqual([])
  })
}

test('normal-motion startup and key interactions emit no browser errors', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto('/?lang=en')
  await page.getByRole('button', { name: 'stack.py', exact: true }).click()
  await page.getByRole('button', { name: 'Run example', exact: true }).click()
  await expect(page.getByRole('status', { name: 'Example output' })).toContainText('Django · DRF')
  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await page.getByRole('button', { name: 'TJ', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'tg')
  expect(errors).toEqual([])
})
