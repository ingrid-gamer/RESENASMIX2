import React from 'react'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ProductsGrid from './ProductsGrid.jsx'
import { StockStatus } from './ProductCard.jsx'

describe('ProductsGrid — renderizado', () => {
  it('renderiza todos los productos recibidos', () => {
    const products = [
      { id: 1, nombre: 'Producto uno', precio: 12000, stock: 3 },
      { id: 2, nombre: 'Producto dos', precio: 0, stock: 5 },
      { id: 3, nombre: 'Producto tres', precio: 25000, stock: 1 },
    ]
    render(<MemoryRouter><ProductsGrid products={products} /></MemoryRouter>)
    expect(screen.getByText('Producto uno')).toBeTruthy()
    expect(screen.getByText('Producto dos')).toBeTruthy()
    expect(screen.getByText('Producto tres')).toBeTruthy()
  })

  it('muestra la alerta cuando el stock alcanza el umbral crítico', () => {
    render(<StockStatus product={{ stock: 2, stockCritico: 2 }} />)
    expect(screen.getByRole('status').textContent).toContain('Stock crítico')
  })
})
