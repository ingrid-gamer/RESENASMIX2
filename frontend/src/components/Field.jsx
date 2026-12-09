export default function Field({ label, name, error, hint, as = 'input', options = [], className = '', ...props }) {
  const id = props.id || name
  const Component = as
  return <div className={`form-field ${className}`}><label htmlFor={id}>{label}</label>{as === 'select' ? <select id={id} name={name} aria-invalid={Boolean(error)} {...props}><option value="">Selecciona…</option>{options.map((option) => typeof option === 'string' ? <option key={option} value={option}>{option}</option> : <option key={option.value} value={option.value}>{option.label}</option>)}</select> : <Component id={id} name={name} aria-invalid={Boolean(error)} {...props} />}{hint && <small className="field-hint">{hint}</small>}{error && <small className="field-error" role="alert">{error}</small>}</div>
}
