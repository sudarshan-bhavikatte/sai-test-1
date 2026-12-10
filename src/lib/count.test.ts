import { describe, expect, it } from 'vitest'
import { countLabel } from './count.ts'

describe('countLabel', () => {
  it('uses the singular for one click only', () => {
    expect(countLabel(0)).toBe('Clicked 0 times')
    expect(countLabel(1)).toBe('Clicked 1 time')
    expect(countLabel(2)).toBe('Clicked 2 times')
  })
})
