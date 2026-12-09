import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import LoginForm from './LoginForm.jsx'

describe('LoginForm — estado y validación', () => {
  it('actualiza el estado al escribir y muestra el error de correo', () => {
    render(<LoginForm />)
    fireEvent.change(screen.getByLabelText('Correo electrónico'), { target: { value: 'correo-invalido' } })
    expect(screen.getAllByRole('alert').some((node) => node.textContent.includes('Usa un correo'))).toBeTrue()
  })

  it('bloquea onSubmit mientras existan errores de validación', () => {
    const onSubmit = jasmine.createSpy('onSubmit')
    render(<LoginForm onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole('button', { name: /Iniciar sesión/ }))
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
