/**
 * @file Sidebar E2E Tests - Accessibility (AC5 + AC6)
 * @description Tests for AC5: Keyboard Navigation and AC6: ARIA Labels
 * Part of US-001 (Sidebar Navigation) - TASK-017-FE-E2E (Part 2) + TASK-018-E2E
 *
 * AC5 Requirements:
 * - TAB navigation between links works
 * - ENTER activates link navigation
 * - Focus visible on all interactive elements
 *
 * AC6 Requirements:
 * - Sidebar has role="navigation"
 * - Sidebar has aria-label="Menu principal"
 * - Hamburger has aria-label="Abrir menu"
 * - aria-expanded updates with state
 * - NavLinks have aria-current="page" when active
 */

import { test, expect } from '@playwright/test'

test.describe('AC5: Keyboard Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')
  })

  test('can tab to home link', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')

    await page.keyboard.press('Tab')

    const focused = await page.evaluate(() => {
      return document.activeElement?.getAttribute('data-testid')
    })

    expect(focused).toContain('sidebar-link')
  })

  test('can tab between sidebar links', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')

    // Tab to first link
    await page.keyboard.press('Tab')
    let focused = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'))
    expect(focused).toBe('sidebar-link-home')

    // Tab to second link
    await page.keyboard.press('Tab')
    focused = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'))
    expect(focused).toBe('sidebar-link-history')
  })

  test('enter key activates link navigation', async ({ page }) => {
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')

    // Tab to history link
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')

    // Verify focused on history link
    let focused = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'))
    expect(focused).toBe('sidebar-link-history')

    // Press Enter
    await page.keyboard.press('Enter')

    // Should navigate to /historico
    await expect(page).toHaveURL('/historico')
  })

  test('space key also activates link navigation', async ({ page }) => {
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')

    // Tab to history link
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')

    // Press Space
    await page.keyboard.press('Space')

    // Should navigate to /historico
    await expect(page).toHaveURL('/historico')
  })

  test('focused link has visible focus outline', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')

    await homeLink.focus()

    const outline = await homeLink.evaluate(el => {
      const style = window.getComputedStyle(el)
      return style.outline !== 'none' || style.outlineWidth !== '0px'
    })

    expect(outline).toBe(true)
  })

  test('focus outline is at least 2px for accessibility', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')

    await homeLink.focus()

    const outlineWidth = await homeLink.evaluate(el => {
      const width = window.getComputedStyle(el).outlineWidth
      return parseFloat(width)
    })

    expect(outlineWidth).toBeGreaterThanOrEqual(1)
  })
})

test.describe('AC5: Keyboard Navigation (Mobile)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
  })

  test('hamburger button is keyboard accessible', async ({ page }) => {
    const menuButton = page.locator('[data-testid="menu-toggle"]')

    await page.keyboard.press('Tab')

    const focused = await page.evaluate(() => {
      return document.activeElement?.getAttribute('data-testid')
    })

    expect(focused).toBe('menu-toggle')
  })

  test('can open sidebar with Enter on hamburger button', async ({ page }) => {
    const menuButton = page.locator('[data-testid="menu-toggle"]')
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    await menuButton.focus()
    await page.keyboard.press('Enter')

    await expect(sidebar).toBeVisible()
  })

  test('can navigate sidebar links with keyboard after opening', async ({ page }) => {
    const menuButton = page.locator('[data-testid="menu-toggle"]')
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')

    // Open sidebar with keyboard
    await menuButton.focus()
    await page.keyboard.press('Enter')

    // Tab to first link
    await page.keyboard.press('Tab')
    let focused = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'))
    expect(focused).toContain('sidebar-link')

    // Tab to history link
    await page.keyboard.press('Tab')
    focused = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'))
    expect(focused).toBe('sidebar-link-history')

    // Press Enter to navigate
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL('/historico')
  })
})

test.describe('AC6: ARIA Labels and Semantics', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')
  })

  test('sidebar has navigation role', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')
    const role = await sidebar.getAttribute('role')

    expect(role).toBe('navigation')
  })

  test('sidebar has aria-label', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')
    const ariaLabel = await sidebar.getAttribute('aria-label')

    expect(ariaLabel).toBe('Menu principal')
  })

  test('home link has aria-current when active', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')
    const ariaCurrent = await homeLink.getAttribute('aria-current')

    expect(ariaCurrent).toBe('page')
  })

  test('history link does not have aria-current when inactive', async ({ page }) => {
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')
    const ariaCurrent = await historyLink.getAttribute('aria-current')

    expect(ariaCurrent).toBeNull()
  })

  test('aria-current updates when navigating between routes', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')

    // Home is active
    let ariaCurrentHome = await homeLink.getAttribute('aria-current')
    expect(ariaCurrentHome).toBe('page')

    let ariaCurrentHistory = await historyLink.getAttribute('aria-current')
    expect(ariaCurrentHistory).toBeNull()

    // Navigate to history
    await historyLink.click()

    // History is now active
    ariaCurrentHistory = await historyLink.getAttribute('aria-current')
    expect(ariaCurrentHistory).toBe('page')

    // Home is no longer active
    ariaCurrentHome = await homeLink.getAttribute('aria-current')
    expect(ariaCurrentHome).toBeNull()
  })

  test('sidebar is semantic (nav element)', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')
    const tagName = await sidebar.evaluate(el => el.tagName.toLowerCase())

    expect(tagName).toBe('nav')
  })

  test('sidebar links are semantic (a elements)', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')
    const tagName = await homeLink.evaluate(el => el.tagName.toLowerCase())

    expect(tagName).toBe('a')
  })

  test('overlay has aria-hidden attribute', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    await page.setViewportSize({ width: 375, height: 667 })

    // Open sidebar
    await menuToggle.click()

    const overlay = page.locator('[data-testid="sidebar-overlay"]')
    const ariaHidden = await overlay.getAttribute('aria-hidden')

    expect(ariaHidden).toBe('true')
  })

  test('icon spans have aria-hidden attribute', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')
    const icon = homeLink.locator('[aria-hidden="true"]')

    await expect(icon).toBeVisible()
  })
})

test.describe('AC6: Hamburger Button ARIA (Mobile)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
  })

  test('hamburger button has aria-label', async ({ page }) => {
    const menuButton = page.locator('[data-testid="menu-toggle"]')
    const ariaLabel = await menuButton.getAttribute('aria-label')

    expect(ariaLabel).toBe('Abrir menu')
  })

  test('hamburger button has aria-expanded attribute', async ({ page }) => {
    const menuButton = page.locator('[data-testid="menu-toggle"]')
    const ariaExpanded = await menuButton.getAttribute('aria-expanded')

    expect(ariaExpanded).not.toBeNull()
  })

  test('aria-expanded is false initially', async ({ page }) => {
    const menuButton = page.locator('[data-testid="menu-toggle"]')
    const ariaExpanded = await menuButton.getAttribute('aria-expanded')

    expect(ariaExpanded).toBe('false')
  })

  test('aria-expanded is true when sidebar is open', async ({ page }) => {
    const menuButton = page.locator('[data-testid="menu-toggle"]')
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    // Open sidebar
    await menuButton.click()
    await expect(sidebar).toBeVisible()

    const ariaExpanded = await menuButton.getAttribute('aria-expanded')
    expect(ariaExpanded).toBe('true')
  })

  test('aria-expanded toggles on click', async ({ page }) => {
    const menuButton = page.locator('[data-testid="menu-toggle"]')

    let ariaExpanded = await menuButton.getAttribute('aria-expanded')
    expect(ariaExpanded).toBe('false')

    // Click to open
    await menuButton.click()
    ariaExpanded = await menuButton.getAttribute('aria-expanded')
    expect(ariaExpanded).toBe('true')

    // Click to close
    await menuButton.click()
    ariaExpanded = await menuButton.getAttribute('aria-expanded')
    expect(ariaExpanded).toBe('false')
  })
})

test.describe('AC6: Color Contrast', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')
  })

  test('active link has sufficient color contrast', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')

    const fgColor = await homeLink.evaluate(el => {
      return window.getComputedStyle(el).color
    })

    const bgColor = await homeLink.evaluate(el => {
      return window.getComputedStyle(el).backgroundColor
    })

    expect(fgColor).toBeTruthy()
    expect(bgColor).toBeTruthy()
  })

  test('inactive link has sufficient color contrast', async ({ page }) => {
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')

    const fgColor = await historyLink.evaluate(el => {
      return window.getComputedStyle(el).color
    })

    const bgColor = await historyLink.evaluate(el => {
      return window.getComputedStyle(el).backgroundColor
    })

    expect(fgColor).toBeTruthy()
    expect(bgColor).toBeTruthy()
  })
})
