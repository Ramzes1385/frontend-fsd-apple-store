import { existsSync } from 'node:fs'
import { baseURL } from './build.preview.ts'
import { chromium, defineConfig } from '@playwright/test'

const browser = existsSync(chromium.executablePath()) ? 'chromium' : 'chrome'

export default defineConfig({
  testDir: '../test/e2e',
  outputDir: '../test-results',
  globalSetup: './build.preview.ts',
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL ?? browser,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
})
