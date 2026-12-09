import { useState } from 'react'
import Field from './Field.jsx'
import { ErrorNotice } from './Notice.jsx'
import { validateEmail, validatePassword, hasErrors } from '../utils/validators.js'

export default function LoginForm({ onSubmit = () => {}, busy = false, errorMessage = '' }) {
  const [values, setValues] = useState({ correo: '', password: '' })
  const [errors, setErrors] = useState({})
  function validate(next) {
    return { correo: validateEmail(next.correo), password: validatePassword(next.password) }
  }
  function change(event) {
    const next = { ...values, [event.target.name]: event.target.value }
    setValues(next)
    setErrors(validate(next))
  }
  function submit(event) {
    event.preventDefault()
    const next = validate(values)
    setErrors(next)
    if (!hasErrors(next)) onSubmit(values)
  }
  return <form className="editorial-form" onSubmit={submit} noValidate>
    <Field label="Correo electrónico" name="correo" type="email" value={values.correo} onChange={change} onBlur={() => setErrors(validate(values))} error={errors.correo} autoComplete="username" maxLength={100} />
    <Field label="Contraseña" name="password" type="password" value={values.password} onChange={change} onBlur={() => setErrors(validate(values))} error={errors.password} autoComplete="current-password" minLength={4} maxLength={10} />
    <ErrorNotice error={errorMessage} />
    <button className="button button-wide" type="submit" disabled={busy}>{busy ? 'Ingresando…' : 'Iniciar sesión ↗'}</button>
  </form>
}
