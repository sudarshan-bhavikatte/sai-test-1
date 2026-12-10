import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Home } from './Home.tsx'

describe('Home', () => {
  it('shows the heading and counts clicks', () => {
    render(<Home />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Your app starts here')
    const button = screen.getByRole('button', { name: 'Clicked 0 times' })
    fireEvent.click(button)
    expect(button).toHaveTextContent('Clicked 1 time')
  })
})
