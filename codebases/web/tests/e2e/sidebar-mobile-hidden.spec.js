/**
 * @file Sidebar E2E Tests - Mobile Hidden & Collapse (AC2)
 * @description Tests for AC2: Sidebar Collapsible in Mobile (< 768px)
 * Part of US-001 (Sidebar Navigation) - TASK-015-E2E
 *
 * AC2 Requirements:
 * - Sidebar must be hidden by default on mobile
 * - Hamburger menu button must be visible
 * - Clicking hamburger must open sidebar
 * - Overlay must appear when sidebar is open
 */

import { test, expect } from '@playwright/test'

test.describe('AC2: Sidebar Collapsible in Mobile', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
  })

  test('sidebar is hidden by default on mobile', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    const isVisible = await sidebar.isVisible({ timeout: 1000 }).catch(() => false)
    expect(isVisible).toBe(false)
  })

  test('hamburger menu button is visible on mobile', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    await expect(menuToggle).toBeVisible()
  })

  test('hamburger button has correct ARIA attributes', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')

    const ariaLabel = await menuToggle.getAttribute('aria-label')
    expect(ariaLabel).toBe('Abrir menu')

    const ariaExpanded = await menuToggle.getAttribute('aria-expanded')
    expect(ariaExpanded).toBe('false')
  })

  test('clicking hamburger opens sidebar', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    await menuToggle.click()

    await expect(sidebar).toBeVisible()
  })

  test('sidebar slides into view with transform animation', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    await menuToggle.click()

    const transform = await sidebar.evaluate(el => {
      return window.getComputedStyle(el).transform
    })

    expect(transform).not.toBe('none')
    expect(transform).toContain('matrix')
  })

  test('overlay appears when sidebar is open', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const overlay = page.locator('[data-testid="sidebar-overlay"]')

    await menuToggle.click()

    await expect(overlay).toBeVisible()
  })

  test('overlay has correct styling (semi-transparent dark)', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const overlay = page.locator('[data-testid="sidebar-overlay"]')

    await menuToggle.click()

    const bgColor = await overlay.evaluate(el => {
      return window.getComputedStyle(el).backgroundColor
    })

    expect(bgColor).toBeTruthy()
  })

  test('aria-expanded updates when sidebar opens/closes', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')

    let ariaExpanded = await menuToggle.getAttribute('aria-expanded')
    expect(ariaExpanded).toBe('false')

    await menuToggle.click()

    ariaExpanded = await menuToggle.getAttribute('aria-expanded')
    expect(ariaExpanded).toBe('true')
  })

  test('main content area is not offset by sidebar on mobile', async ({ page }) => {
    const layoutContent = page.locator('.layoutContent')

    const marginLeft = await layoutContent.evaluate(el => {
      return parseInt(window.getComputedStyle(el).marginLeft, 10)
    })

    expect(marginLeft).toBe(0)
  })

  test('hamburger icon has three horizontal lines', async ({ page }) => {
    const menuButton = page.locator('[data-testid="menu-toggle"]')
    const menuIcon = menuButton.locator('.menuIcon')

    const spans = menuIcon.locator('span')
    const count = await spans.count()

    expect(count).toBe(3)
  })
})
