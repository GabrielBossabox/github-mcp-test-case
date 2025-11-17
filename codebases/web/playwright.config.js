/* eslint-env node */
import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: false,
    retries: 0, // evita repetição automática (útil pra debugging)
    use: {
        headless: true,                 // mostrar janelas para o público
        viewport: { width: 1280, height: 800 },
        video: 'on-first-retry',         // grava vídeo no primeiro erro
        trace: 'on',                     // salva trace sempre (Claude pode analisar)
        screenshot: 'only-on-failure',   // captura em falhas
    },
    reporter: [['list'], ['html', { open: 'never' }]],
    webServer: {
        command: 'npm run dev',
        port: 5173,
        reuseExistingServer: !process.env.CI,
        timeout: 60 * 1000,
    },
});