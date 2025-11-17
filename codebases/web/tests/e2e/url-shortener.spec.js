import { test, expect } from '@playwright/test'

// URL base da aplicação
const BASE_URL = 'http://localhost:5173'

test.describe('Encurtador de URL - E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL)
  })

  test('1. Encurtar URL com sucesso', async ({ page }) => {
    // Preencher input com URL válida
    const testUrl = 'https://www.example.com/very-long-url-that-needs-shortening'
    await page.fill('[data-testid="url-input"]', testUrl)

    // Clicar em "Encurtar"
    await page.click('[data-testid="shorten-button"]')

    // Aguardar resultado aparecer
    await page.waitForSelector('[data-testid="result-card"]', { timeout: 10000 })

    // Verificar que link curto aparece
    const shortLink = page.locator('[data-testid="short-link"]')
    await expect(shortLink).toBeVisible()

    const shortLinkText = await shortLink.textContent()
    expect(shortLinkText).toContain(BASE_URL)

    // Verificar que botão "Copiar" funciona
    const copyButton = page.locator('[data-testid="copy-button"]')
    await expect(copyButton).toBeVisible()
    await copyButton.click()

    // Verificar feedback de "Copiado"
    await expect(copyButton).toContainText('Copiado')
  })

  test('2. Validação de URL inválida', async ({ page }) => {
    // Tentar encurtar URL sem http/https
    await page.fill('[data-testid="url-input"]', 'example.com')
    await page.click('[data-testid="shorten-button"]')

    // Verificar mensagem de erro
    await page.waitForSelector('[data-testid="error-message"]', { timeout: 5000 })
    const errorMessage = page.locator('[data-testid="error-message"]')
    await expect(errorMessage).toBeVisible()
    await expect(errorMessage).toContainText('http')
  })

  test('3. URL duplicada retorna mesmo link', async ({ page }) => {
    const testUrl = 'https://www.duplicate-test.com/same-url'

    // Encurtar primeira vez
    await page.fill('[data-testid="url-input"]', testUrl)
    await page.click('[data-testid="shorten-button"]')
    await page.waitForSelector('[data-testid="result-card"]', { timeout: 10000 })

    // Capturar primeiro shortCode
    const firstShortLink = await page.locator('[data-testid="short-link"]').textContent()
    const firstShortCode = firstShortLink.split('/').pop()

    // Limpar e encurtar a mesma URL novamente
    await page.fill('[data-testid="url-input"]', '')
    await page.fill('[data-testid="url-input"]', testUrl)
    await page.click('[data-testid="shorten-button"]')
    await page.waitForSelector('[data-testid="result-card"]', { timeout: 10000 })

    // Capturar segundo shortCode
    const secondShortLink = await page.locator('[data-testid="short-link"]').textContent()
    const secondShortCode = secondShortLink.split('/').pop()

    // Verificar que são iguais
    expect(firstShortCode).toBe(secondShortCode)
  })

  test('4. Histórico mostra URLs', async ({ page }) => {
    // Encurtar duas URLs diferentes
    const url1 = 'https://www.test-history-1.com/url-one'
    const url2 = 'https://www.test-history-2.com/url-two'

    // Encurtar primeira URL
    await page.fill('[data-testid="url-input"]', url1)
    await page.click('[data-testid="shorten-button"]')
    await page.waitForSelector('[data-testid="result-card"]', { timeout: 10000 })

    // Encurtar segunda URL
    await page.fill('[data-testid="url-input"]', '')
    await page.fill('[data-testid="url-input"]', url2)
    await page.click('[data-testid="shorten-button"]')
    await page.waitForSelector('[data-testid="result-card"]', { timeout: 10000 })

    // Navegar para histórico
    await page.click('text=Histórico')
    await page.waitForURL('**/historico')

    // Verificar que histórico carregou
    const historyList = page.locator('[data-testid="history-list"]')
    await expect(historyList).toBeVisible({ timeout: 10000 })

    // Verificar que ambas URLs aparecem
    const cards = page.locator('[data-testid="url-card"]')
    const count = await cards.count()
    expect(count).toBeGreaterThanOrEqual(2)

    // Verificar que as URLs estão presentes
    const pageContent = await page.textContent('body')
    expect(pageContent).toContain('test-history-1.com')
    expect(pageContent).toContain('test-history-2.com')
  })

  test('5. Redirecionamento funciona', async ({ page }) => {
    const testUrl = 'https://example.com/'

    // Encurtar URL
    await page.fill('[data-testid="url-input"]', testUrl)
    await page.click('[data-testid="shorten-button"]')
    await page.waitForSelector('[data-testid="result-card"]', { timeout: 10000 })

    // Capturar link curto
    const shortLink = await page.locator('[data-testid="short-link"]').textContent()
    const shortCode = shortLink.split('/').pop()

    // Acessar link curto diretamente e verificar redirecionamento
    await page.goto(`${BASE_URL}/${shortCode}`)

    // Aguardar redirecionamento (usando waitForURL com timeout maior)
    await page.waitForURL(testUrl, { timeout: 15000 })

    // Verificar que foi redirecionado para URL original
    expect(page.url()).toBe(testUrl)
  })

  test('6. Link não encontrado mostra erro 404', async ({ page }) => {
    // Acessar um shortCode inexistente
    await page.goto(`${BASE_URL}/invalid123`)

    // Verificar que página de erro aparece
    await page.waitForSelector('[data-testid="error-404"]', { timeout: 10000 })
    const errorSection = page.locator('[data-testid="error-404"]')
    await expect(errorSection).toBeVisible()
    await expect(errorSection).toContainText('não encontrado')
  })
})
