import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import DarkModeToggle from '@/components/DarkModeToggle'

describe('DarkModeToggle', () => {
  const mockToggleDarkMode = jest.fn()

  beforeEach(() => {
    mockToggleDarkMode.mockClear()
  })

  it('renders in light mode by default', () => {
    render(<DarkModeToggle darkMode={false} toggleDarkMode={mockToggleDarkMode} />)
    
    expect(screen.getByText('Light Mode')).toBeInTheDocument()
    expect(screen.getByLabelText('Switch to dark mode')).toBeInTheDocument()
  })

  it('renders in dark mode when darkMode is true', () => {
    render(<DarkModeToggle darkMode={true} toggleDarkMode={mockToggleDarkMode} />)
    
    expect(screen.getByText('Dark Mode')).toBeInTheDocument()
    expect(screen.getByLabelText('Switch to light mode')).toBeInTheDocument()
  })

  it('calls toggleDarkMode when clicked', () => {
    render(<DarkModeToggle darkMode={false} toggleDarkMode={mockToggleDarkMode} />)
    
    const button = screen.getByRole('switch')
    fireEvent.click(button)
    
    expect(mockToggleDarkMode).toHaveBeenCalledTimes(1)
  })

  it('has proper accessibility attributes', () => {
    render(<DarkModeToggle darkMode={false} toggleDarkMode={mockToggleDarkMode} />)
    
    const button = screen.getByRole('switch')
    expect(button).toHaveAttribute('aria-pressed', 'false')
  })

  it('shows correct aria-pressed value for dark mode', () => {
    render(<DarkModeToggle darkMode={true} toggleDarkMode={mockToggleDarkMode} />)
    
    const button = screen.getByRole('switch')
    expect(button).toHaveAttribute('aria-pressed', 'true')
  })
})
