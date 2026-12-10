import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/ and https://vitest.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
    // Unit and component tests sit next to the code; Playwright specs in e2e/ are not Vitest's.
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
