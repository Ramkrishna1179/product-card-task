import React from 'react'
import { render, screen } from '@testing-library/react'
import ProductCard from '@/components/ProductCard'

const mockProduct = {
  id: 1,
  title: 'Test Product',
  description: 'This is a test product description',
  image: '/test-image.jpg',
  price: '₹999',
  rating: 4.5,
  inStock: true
}

const mockOutOfStockProduct = {
  ...mockProduct,
  id: 2,
  title: 'Out of Stock Product',
  inStock: false
}

describe('ProductCard', () => {
  it('renders product information correctly', () => {
    render(<ProductCard product={mockProduct} />)
    
    expect(screen.getByRole('heading', { name: 'Test Product' })).toBeInTheDocument()
    expect(screen.getByText('This is a test product description')).toBeInTheDocument()
    expect(screen.getByText('₹999')).toBeInTheDocument()
    expect(screen.getByText('4.5')).toBeInTheDocument()
    expect(screen.getByText('View More')).toBeInTheDocument()
  })

  it('displays out of stock badge when product is out of stock', () => {
    render(<ProductCard product={mockOutOfStockProduct} />)
    
    expect(screen.getByRole('status', { name: 'Out of stock' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Out of Stock Product' })).toBeInTheDocument()
  })

  it('has proper accessibility attributes', () => {
    render(<ProductCard product={mockProduct} />)
    
    const article = screen.getByRole('article')
    expect(article).toHaveAttribute('aria-label', 'Product: Test Product')
    
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('aria-label', 'View More - Test Product')
  })

  it('disables button when product is out of stock', () => {
    render(<ProductCard product={mockOutOfStockProduct} />)
    
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-disabled', 'true')
  })

  it('has proper image attributes', () => {
    render(<ProductCard product={mockProduct} />)
    
    const image = screen.getByAltText('Test Product')
    expect(image).toBeInTheDocument()
  })

  it('has proper rating display', () => {
    render(<ProductCard product={mockProduct} />)
    
    const ratingElement = screen.getByLabelText('Rating: 4.5 out of 5 stars')
    expect(ratingElement).toBeInTheDocument()
  })
})
