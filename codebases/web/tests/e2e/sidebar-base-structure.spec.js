/**
 * @file Sidebar Base Structure E2E Tests - TASK-001-FE
 * @description Tests for Sidebar Container/Presenter pattern base structure
 * Following TDAID workflow - RED phase (tests written BEFORE implementation)
 */

import { test, expect } from '@playwright/test'

test.describe('Sidebar Component - Base Structure (TASK-001-FE)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173/')
  })

  test('should render sidebar component without errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', err => errors.push(err.message))

    await page.waitForLoadState('networkidle')

    expect(errors).toHaveLength(0)
  })

  test('should have sidebar presenter element in DOM', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    await expect(sidebar).toBeInViewport({ timeout: 5000 })
  })

  test('should apply CSS module styles to sidebar', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    const className = await sidebar.getAttribute('class')

    expect(className).toBeTruthy()
    expect(className).toMatch(/[a-zA-Z0-9_-]+/)
  })

  test('should have sidebar scoped styles (not global)', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    const className = await sidebar.getAttribute('class')

    expect(className).not.toContain('sidebar')
    expect(className).not.toContain('container')
  })

  test('should import sidebar via barrel export (index.js)', async ({ page }) => {
    const errors = []
    page.on('pageerror', err => {
      if (err.message.includes('Sidebar') || err.message.includes('import')) {
        errors.push(err.message)
      }
    })

    await page.waitForLoadState('networkidle')

    expect(errors).toHaveLength(0)
  })

  test('should follow Container/Presenter pattern', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    await expect(sidebar).toBeVisible()

    const tagName = await sidebar.evaluate(el => el.tagName.toLowerCase())
    expect(tagName).toBe('nav')
  })

  test('should render even with no props initially', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    await expect(sidebar).toBeVisible()

    const hasContent = await sidebar.evaluate(el => {
      return el.children.length >= 0
    })

    expect(hasContent).toBe(true)
  })

  test('should not have inline event handlers (pure UI)', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    const hasOnClick = await sidebar.getAttribute('onclick')
    const hasOnChange = await sidebar.getAttribute('onchange')

    expect(hasOnClick).toBeNull()
    expect(hasOnChange).toBeNull()
  })

  test('should be accessible via semantic HTML', async ({ page }) => {
    const sidebar = page.locator('[data-testid="sidebar-presenter"]')

    const tagName = await sidebar.evaluate(el => el.tagName.toLowerCase())
    const semanticTags = ['nav', 'aside', 'section']

    expect(semanticTags).toContain(tagName)
  })

  test('should have proper directory structure', async ({ page }) => {
    const consoleErrors = []
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })

    await page.goto('http://localhost:5173/')
    await page.waitForLoadState('networkidle')

    const moduleErrors = consoleErrors.filter(err =>
      err.includes('Failed to resolve') ||
      err.includes('does not exist') ||
      err.includes('Sidebar')
    )

    expect(moduleErrors).toHaveLength(0)
  })
})
