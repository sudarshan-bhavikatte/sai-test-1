import { defineConfig } from '@playwright/test'
import chromium from '@sparticuz/chromium'

export default defineConfig({
  testDir: './e2e',
  use: { launchOptions: { executablePath: await chromium.executablePath(), args: chromium.args } },
})
