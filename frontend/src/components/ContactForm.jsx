import { useState } from 'react'
import Field from './Field.jsx'
import { validateContact, hasErrors } from '../utils/validators.js'
export default function ContactForm({ onSubmit = () => {} }) {
  const [values, setValues] = useState({ nombre: '', correo: '', comentario: '' }); const [errors, setErrors] = useState({})
  function change(event) { const next = { ...values, [event.target.name]: event.target.value }; setValues(next); setErrors(validateContact(next)) }
  function submit(event) { event.preventDefault(); const next = validateContact(values); setErrors(next); if (!hasErrors(next)) onSubmit(values) }
  return <form onSubmit={submit} noValidate><Field label="Nombre" name="nombre" value={values.nombre} onChange={change} error={errors.nombre} /><Field label="Correo" name="correo" value={values.correo} onChange={change} error={errors.correo} /><Field as="textarea" label="Comentario" name="comentario" value={values.comentario} onChange={change} error={errors.comentario} /><button type="submit">Enviar</button></form>
}
