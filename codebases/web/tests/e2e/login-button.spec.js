import { test, expect } from '@playwright/test'

// URL base da aplicação
const BASE_URL = 'http://localhost:5173'

test.describe('Botão Login no Header - E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL)
  })

  test('1. Deve exibir botão login no header desktop', async ({ page }) => {
    // Configurar viewport desktop
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')

    // Verificar botão visível
    const loginButton = page.locator('[data-testid="login-button"]')
    await expect(loginButton).toBeVisible()
    await expect(loginButton).toHaveText('login')
  })

  test('2. Deve navegar para /login ao clicar (desktop)', async ({ page }) => {
    // Configurar viewport desktop
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')

    // Clicar no botão e verificar navegação
    await page.click('[data-testid="login-button"]')
    await expect(page).toHaveURL(/\/login/)
  })

  test('3. Deve exibir botão login no menu mobile', async ({ page }) => {
    // Configurar viewport mobile
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')

    // Abrir menu hamburguer
    await page.click('button[aria-label="Toggle menu"]')

    // Verificar botão visível no menu mobile
    const loginButtonMobile = page.locator('[data-testid="login-button-mobile"]')
    await expect(loginButtonMobile).toBeVisible()
    await expect(loginButtonMobile).toHaveText('login')
  })

  test('4. Deve navegar e fechar menu ao clicar (mobile)', async ({ page }) => {
    // Configurar viewport mobile
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')

    // Abrir menu hamburguer
    await page.click('button[aria-label="Toggle menu"]')

    // Aguardar botão mobile aparecer (indica que menu abriu)
    await page.waitForSelector('[data-testid="login-button-mobile"]', { state: 'visible', timeout: 5000 })

    // Clicar no botão login
    await page.click('[data-testid="login-button-mobile"]')

    // Verificar navegação
    await expect(page).toHaveURL(/\/login/)

    // Verificar menu fechou - botão mobile não deve mais estar visível
    await page.waitForTimeout(300) // Aguardar transição CSS (200ms + buffer)
    const loginButtonMobile = page.locator('[data-testid="login-button-mobile"]')
    const isVisible = await loginButtonMobile.isVisible()
    expect(isVisible).toBe(false)
  })

  test('5. Deve ser acessível via teclado', async ({ page }) => {
    // Configurar viewport desktop
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')

    // Navegar com Tab até o botão login (logo -> Encurtar -> login)
    await page.keyboard.press('Tab') // Logo
    await page.keyboard.press('Tab') // Encurtar
    await page.keyboard.press('Tab') // Login

    // Verificar foco no botão login
    const focusedElement = await page.evaluate(() =>
      document.activeElement.getAttribute('data-testid')
    )
    expect(focusedElement).toBe('login-button')

    // Pressionar Enter para navegar
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/login/)
  })

  test('6. Deve ter estilo consistente com botão Histórico', async ({ page }) => {
    // Configurar viewport desktop
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')

    // Aguardar ambos os botões estarem visíveis
    await page.waitForSelector('[data-testid="login-button"]', { state: 'visible' })

    // Capturar estilos dos dois botões usando navegação DOM
    const loginButton = page.locator('[data-testid="login-button"]')
    const historicoButton = page.locator('a[href="/historico"]').first()

    const loginStyles = await loginButton.evaluate(el => ({
      fontSize: getComputedStyle(el).fontSize,
      padding: getComputedStyle(el).padding,
      borderRadius: getComputedStyle(el).borderRadius,
      fontWeight: getComputedStyle(el).fontWeight
    }))

    const historicoStyles = await historicoButton.evaluate(el => ({
      fontSize: getComputedStyle(el).fontSize,
      padding: getComputedStyle(el).padding,
      borderRadius: getComputedStyle(el).borderRadius,
      fontWeight: getComputedStyle(el).fontWeight
    }))

    // Validar estilos idênticos
    expect(loginStyles.fontSize).toBe(historicoStyles.fontSize)
    expect(loginStyles.padding).toBe(historicoStyles.padding)
    expect(loginStyles.borderRadius).toBe(historicoStyles.borderRadius)
    expect(loginStyles.fontWeight).toBe(historicoStyles.fontWeight)
  })

  test('7. Deve manter layout em diferentes resoluções', async ({ page }) => {
    const resolutions = [
      { width: 320, height: 568, isMobile: true },
      { width: 375, height: 667, isMobile: true },
      { width: 768, height: 1024, isMobile: false },
      { width: 1024, height: 768, isMobile: false },
      { width: 1920, height: 1080, isMobile: false }
    ]

    for (const resolution of resolutions) {
      await page.setViewportSize({ width: resolution.width, height: resolution.height })
      await page.goto('/')

      if (resolution.isMobile) {
        // Mobile: botão deve estar no menu hamburguer
        await page.click('button[aria-label="Toggle menu"]')
        const loginButtonMobile = page.locator('[data-testid="login-button-mobile"]')
        await expect(loginButtonMobile).toBeVisible()
      } else {
        // Desktop: botão deve estar visível diretamente no header
        const loginButton = page.locator('[data-testid="login-button"]')
        await expect(loginButton).toBeVisible()
      }

      // Validar que não há scroll horizontal
      const hasHorizontalScroll = await page.evaluate(() =>
        document.body.scrollWidth > window.innerWidth
      )
      expect(hasHorizontalScroll).toBe(false)
    }
  })

  test('8. Deve exibir feedback visual de hover (desktop)', async ({ page }) => {
    // Configurar viewport desktop
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')

    const loginButton = page.locator('[data-testid="login-button"]')

    // Capturar cor de fundo antes do hover
    const bgColorBefore = await loginButton.evaluate(el =>
      getComputedStyle(el).backgroundColor
    )

    // Fazer hover
    await loginButton.hover()

    // Capturar cor de fundo depois do hover (aguardar transição)
    await page.waitForTimeout(250) // Aguardar transição de 200ms
    const bgColorAfter = await loginButton.evaluate(el =>
      getComputedStyle(el).backgroundColor
    )

    // Validar que a cor mudou (feedback visual)
    expect(bgColorBefore).not.toBe(bgColorAfter)
  })

  test('9. Botão deve estar posicionado antes do botão Histórico', async ({ page }) => {
    // Configurar viewport desktop
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')

    // Aguardar botão login estar visível
    await page.waitForSelector('[data-testid="login-button"]', { state: 'visible' })

    // Capturar todos os links de navegação desktop usando seletor nav > ul > li > a
    const navLinks = await page.locator('nav ul li a').allTextContents()

    // Validar que contém 'login' e 'Histórico' na ordem correta
    const loginIndex = navLinks.indexOf('login')
    const historicoIndex = navLinks.indexOf('Histórico')

    expect(loginIndex).toBeGreaterThan(-1)
    expect(historicoIndex).toBeGreaterThan(-1)
    expect(loginIndex).toBeLessThan(historicoIndex)
  })

  test('10. Botão deve ter atributo href correto', async ({ page }) => {
    // Configurar viewport desktop
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto('/')

    const loginButton = page.locator('[data-testid="login-button"]')

    // Verificar atributo href
    await expect(loginButton).toHaveAttribute('href', '/login')
  })
})
