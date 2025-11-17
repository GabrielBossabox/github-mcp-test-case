/**
 * @file Sidebar E2E Tests - Desktop Visibility (AC1)
 * @description Tests for AC1: Sidebar Visible in Desktop (>= 768px)
 * Part of US-001 (Sidebar Navigation) - TASK-014-E2E
 *
 * AC1 Requirements:
 * - Sidebar must be visibly fixed on the left side
 * - Must display links for "Home" (/) and "Histórico" (/historico)
 * - Active link must be highlighted
 */

import { test, expect } from '@playwright/test'

test.describe('AC1: Sidebar Visible in Desktop', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')
  })

  test('sidebar is fixed and visible at desktop viewport', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')
    await expect(sidebar).toBeVisible()

    const computedStyle = await sidebar.evaluate(el => {
      return window.getComputedStyle(el)
    })

    expect(computedStyle.position).toBe('fixed')
  })

  test('sidebar has correct width and positioning for desktop', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    const boundingBox = await sidebar.boundingBox()
    expect(boundingBox).not.toBeNull()
    expect(boundingBox.width).toBe(240)
    expect(boundingBox.x).toBe(0)
  })

  test('sidebar contains Home link', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')
    await expect(homeLink).toBeVisible()
    await expect(homeLink).toContainText('Home')
  })

  test('sidebar contains Histórico (History) link', async ({ page }) => {
    const historyLink = page.locator('[data-testid="sidebar-link-history"]')
    await expect(historyLink).toBeVisible()
    await expect(historyLink).toContainText('Histórico')
  })

  test('Home link is active by default on root route', async ({ page }) => {
    const homeLink = page.locator('[data-testid="sidebar-link-home"]')

    const className = await homeLink.getAttribute('class')
    expect(className).toContain('linkActive')
  })

  test('sidebar is not dismissible on desktop (no hamburger button)', async ({ page }) => {
    const menuToggle = page.locator('[data-testid="menu-toggle"]')
    await expect(menuToggle).not.toBeVisible()
  })

  test('main content is offset by sidebar width on desktop', async ({ page }) => {
    const layoutContent = page.locator('.layoutContent')

    const marginLeft = await layoutContent.evaluate(el => {
      return parseInt(window.getComputedStyle(el).marginLeft, 10)
    })

    expect(marginLeft).toBe(240)
  })

  test('sidebar has semantic nav element with ARIA labels', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    const role = await sidebar.getAttribute('role')
    expect(role).toBe('navigation')

    const ariaLabel = await sidebar.getAttribute('aria-label')
    expect(ariaLabel).toBe('Menu principal')
  })

  test('scrolling does not hide sidebar on desktop', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    await page.evaluate(() => {
      window.scrollBy(0, 1000)
    })

    await expect(sidebar).toBeVisible()
  })
})
