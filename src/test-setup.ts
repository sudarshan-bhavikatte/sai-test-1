// Vitest setup (vite.config.ts test.setupFiles): jest-dom matchers on expect, and an
// unmounted DOM after each test (Testing Library cleans up by itself only with globals).
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
})
