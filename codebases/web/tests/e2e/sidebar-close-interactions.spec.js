/**
 * @file Sidebar E2E Tests - Close Interactions (AC3)
 * @description Tests for AC3: Closing Sidebar in Mobile
 * Part of US-001 (Sidebar Navigation) - TASK-016-E2E
 *
 * AC3 Requirements:
 * - Clicking link should close sidebar
 * - Clicking overlay should close sidebar
 * - Pressing ESC should close sidebar
 * - Navigation should occur when link is clicked
 */

import { test, expect } from '@playwright/test'

test.describe('AC3: Closing Sidebar in Mobile', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
  })

  test('clicking link closes sidebar and navigates', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    // Open sidebar
    await menuToggle.click()
    await expect(sidebar).toBeVisible()

    // Click history link
    await historyLink.click()

    // Verify navigation occurred
    await expect(page).toHaveURL('/historico')

    // Verify sidebar closed
    const isVisible = await sidebar.isVisible({ timeout: 1000 }).catch(() => false)
    expect(isVisible).toBe(false)
  })

  test('clicking overlay closes sidebar without navigation', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const overlay = page.locator('[data-testid="sidebar-overlay"]')
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    // Open sidebar
    await menuToggle.click()
    await expect(sidebar).toBeVisible()
    await expect(overlay).toBeVisible()

    // Click overlay
    await overlay.click()

    // Verify sidebar closed
    const isVisible = await sidebar.isVisible({ timeout: 1000 }).catch(() => false)
    expect(isVisible).toBe(false)

    // Verify still on home route (no navigation)
    await expect(page).toHaveURL('/')
  })

  test('pressing ESC key closes sidebar', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    // Open sidebar
    await menuToggle.click()
    await expect(sidebar).toBeVisible()

    // Press ESC
    await page.keyboard.press('Escape')

    // Verify sidebar closed
    const isVisible = await sidebar.isVisible({ timeout: 1000 }).catch(() => false)
    expect(isVisible).toBe(false)

    // Verify still on home route
    await expect(page).toHaveURL('/')
  })

  test('pressing ESC multiple times does not cause errors', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')

    // Open sidebar
    await menuToggle.click()

    // Press ESC multiple times
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')

    // No errors thrown, app still functional
    await expect(page).toHaveURL('/')
  })

  test('clicking home link closes sidebar and stays on home', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    // Navigate to history first
    await page.goto('/historico')

    // Open sidebar
    await menuToggle.click()
    await expect(sidebar).toBeVisible()

    // Click home link
    await homeLink.click()

    // Verify navigation occurred
    await expect(page).toHaveURL('/')

    // Verify sidebar closed
    const isVisible = await sidebar.isVisible({ timeout: 1000 }).catch(() => false)
    expect(isVisible).toBe(false)
  })

  test('overlay click does not trigger link navigation', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const overlay = page.locator('[data-testid="sidebar-overlay"]')

    // Open sidebar
    await menuToggle.click()

    // Click overlay (not the link)
    await overlay.click()

    // Verify no navigation occurred
    await expect(page).toHaveURL('/')
  })

  test('reopening sidebar after close works correctly', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    // Open sidebar
    await menuToggle.click()
    await expect(sidebar).toBeVisible()

    // Close with ESC
    await page.keyboard.press('Escape')
    let isVisible = await sidebar.isVisible({ timeout: 1000 }).catch(() => false)
    expect(isVisible).toBe(false)

    // Reopen
    await menuToggle.click()
    await expect(sidebar).toBeVisible()

    // Close with overlay
    const overlay = page.locator('[data-testid="sidebar-overlay"]')
    await overlay.click()
    isVisible = await sidebar.isVisible({ timeout: 1000 }).catch(() => false)
    expect(isVisible).toBe(false)

    // Reopen and verify
    await menuToggle.click()
    await expect(sidebar).toBeVisible()
  })

  test('overlay is removed from DOM when sidebar is closed', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    const overlay = page.locator('[data-testid="sidebar-overlay"]')

    // Open sidebar
    await menuToggle.click()
    const isVisibleOpen = await overlay.isVisible()
    expect(isVisibleOpen).toBe(true)

    // Close sidebar
    await page.keyboard.press('Escape')

    // Overlay should not be in DOM
    const count = await overlay.count()
    expect(count).toBe(0)
  })
})
