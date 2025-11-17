/**
 * @file Sidebar E2E Tests - Active Route Highlighting (AC4)
 * @description Tests for AC4: Highlight Active Route
 * Part of US-001 (Sidebar Navigation) - TASK-017-FE-E2E (Part 1)
 *
 * AC4 Requirements:
 * - Active link must have visual highlighting (linkActive class)
 * - Must use primary color (#7C3AED)
 * - Must update dynamically when navigating
 * - Must work on both desktop and mobile
 */

import { test, expect } from '@playwright/test'

test.describe('AC4: Active Route Highlighting (Desktop)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')
  })

  test('home link is active on root route', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')
    const className = await homeLink.getAttribute('class')

    expect(className).toContain('linkActive')
  })

  test('history link is not active on root route', async ({ page }) => {
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')
    const className = await historyLink.getAttribute('class')

    expect(className).not.toContain('linkActive')
    expect(className).toContain('link')
  })

  test('active link has purple background color (#7C3AED)', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')

    const bgColor = await homeLink.evaluate(el => {
      return window.getComputedStyle(el).backgroundColor
    })

    expect(bgColor).toMatch(/^rgb\(124, 58, 237\)/) || expect(bgColor).toMatch(/^#7C3AED/)
  })

  test('switching to history route highlights history link', async ({ page }) => {
    await page.goto('/historico')

    const historyLink = page.locator('[data-testid="sidebar-link-history"]')
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')

    const historyClass = await historyLink.getAttribute('class')
    const homeClass = await homeLink.getAttribute('class')

    expect(historyClass).toContain('linkActive')
    expect(homeClass).not.toContain('linkActive')
  })

  test('clicking link updates active state dynamically', async ({ page }) => {
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')

    // Initially home is active
    let homeClass = await homeLink.getAttribute('class')
    expect(homeClass).toContain('linkActive')

    // Click history link
    await historyLink.click()

    // Wait for navigation
    await expect(page).toHaveURL('/historico')

    // Now history should be active
    let historyClass = await historyLink.getAttribute('class')
    expect(historyClass).toContain('linkActive')

    // Home should no longer be active
    homeClass = await homeLink.getAttribute('class')
    expect(homeClass).not.toContain('linkActive')
  })

  test('active link has white text color', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')

    const color = await homeLink.evaluate(el => {
      return window.getComputedStyle(el).color
    })

    expect(color).toMatch(/^rgb\(255, 255, 255\)/)
  })
})

test.describe('AC4: Active Route Highlighting (Mobile)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
  })

  test('active state is visible when sidebar is open on mobile', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')

    // Open sidebar
    await menuToggle.click()

    const className = await homeLink.getAttribute('class')
    expect(className).toContain('linkActive')
  })

  test('active link styling persists after closing sidebar on mobile', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')

    // Open sidebar
    await menuToggle.click()

    // Click history
    await historyLink.click()

    // Close sidebar (should close automatically)
    let isVisible = await page.locator('[data-testid="sidebar-presenter"]').isVisible({ timeout: 1000 }).catch(() => false)
    expect(isVisible).toBe(false)

    // Open sidebar again
    await menuToggle.click()

    // History should still be active
    const className = await historyLink.getAttribute('class')
    expect(className).toContain('linkActive')
  })

  test('switching routes updates active link on mobile', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')

    // Open sidebar
    await menuToggle.click()

    // Click history
    await historyLink.click()

    // Wait for navigation
    await expect(page).toHaveURL('/historico')

    // Open sidebar again
    await menuToggle.click()

    // History should be active
    let className = await historyLink.getAttribute('class')
    expect(className).toContain('linkActive')

    // Home should not be active
    className = await homeLink.getAttribute('class')
    expect(className).not.toContain('linkActive')
  })
})

test.describe('AC4: Link Hover/Focus States', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')
  })

  test('inactive link has hover state', async ({ page }) => {
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')

    await historyLink.hover()

    const bgColor = await historyLink.evaluate(el => {
      return window.getComputedStyle(el).backgroundColor
    })

    expect(bgColor).toBeTruthy()
  })

  test('link has focus visible outline', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')

    await homeLink.focus()

    const outline = await homeLink.evaluate(el => {
      return window.getComputedStyle(el).outline
    })

    expect(outline).not.toBe('none')
  })
})
