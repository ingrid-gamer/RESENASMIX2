import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import ThemeControl from './ThemeControl.jsx'

describe('ThemeControl — evento', () => {
  it('invoca el callback al alternar el tema', () => {
    const onToggle = jasmine.createSpy('onToggle')
    render(<ThemeControl theme="light" onToggle={onToggle} />)
    fireEvent.click(screen.getByRole('button', { name: 'Activar tema oscuro' }))
    expect(onToggle).toHaveBeenCalled()
  })
})
