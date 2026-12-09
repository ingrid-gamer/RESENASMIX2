import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ProductCard, { ActionButton } from './ProductCard.jsx'

describe('ProductCard — props y eventos', () => {
  const product = { id: 10, nombre: 'Teclado compacto', precio: 34990, stock: 8, codigoProducto: 'KB-010', categoria: { nombre: 'Periféricos' } }

  it('recibe y muestra el nombre y precio desde sus props', () => {
    render(<MemoryRouter><ProductCard product={product} /></MemoryRouter>)
    expect(screen.getByText('Teclado compacto')).toBeTruthy()
    expect(screen.getByText(/34/)).toBeTruthy()
  })

  it('recibe la etiqueta y el callback de un botón reutilizable', () => {
    const onClick = jasmine.createSpy('onClick')
    render(<ActionButton label="Comprar" ariaLabel="Comprar ahora" onClick={onClick} />)
    fireEvent.click(screen.getByRole('button', { name: 'Comprar ahora' }))
    expect(screen.getByText('Comprar')).toBeTruthy()
    expect(onClick).toHaveBeenCalled()
  })

  it('ejecuta onAdd al pulsar el botón de añadir', () => {
    const onAdd = jasmine.createSpy('onAdd')
    render(<MemoryRouter><ProductCard product={product} onAdd={onAdd} /></MemoryRouter>)
    fireEvent.click(screen.getByRole('button', { name: /añadir teclado compacto/i }))
    expect(onAdd).toHaveBeenCalledOnceWith(product)
  })
})
