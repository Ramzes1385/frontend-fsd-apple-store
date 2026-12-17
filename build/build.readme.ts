import preview from './build.playwright.ts'
import { defineConfig } from '@playwright/test'

export default defineConfig(preview, {
  testMatch: '**/readme.capture.ts',
  use: { colorScheme: 'light', reducedMotion: 'reduce', deviceScaleFactor: 1 },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    {
      name: 'mobile',
      use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
  ],
})
