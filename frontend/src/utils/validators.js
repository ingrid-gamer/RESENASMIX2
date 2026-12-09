const EMAIL_PATTERN = /^[A-Z0-9._%+-]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i
const URL_PATTERN = /^https?:\/\/.+/i

export function validateEmail(value) {
  const email = String(value ?? '').trim()
  if (!email) return 'El correo es obligatorio.'
  if (email.length > 100) return 'El correo no puede superar 100 caracteres.'
  if (!EMAIL_PATTERN.test(email)) return 'Usa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.'
  return ''
}

export function validatePassword(value) {
  const password = String(value ?? '')
  if (!password) return 'La contraseña es obligatoria.'
  if (password.length < 4 || password.length > 10) return 'La contraseña debe tener entre 4 y 10 caracteres.'
  return ''
}

export function validateRun(value) {
  const run = String(value ?? '').trim().toUpperCase()
  if (!run) return 'El RUN es obligatorio.'
  if (!/^[0-9]{6,8}[0-9K]$/.test(run)) return 'Ingresa el RUN sin puntos ni guion (7 a 9 caracteres).'
  const body = run.slice(0, -1)
  let multiplier = 2
  let sum = 0
  for (let index = body.length - 1; index >= 0; index -= 1) {
    sum += Number(body[index]) * multiplier
    multiplier = multiplier === 7 ? 2 : multiplier + 1
  }
  const remainder = 11 - (sum % 11)
  const verifier = remainder === 11 ? '0' : remainder === 10 ? 'K' : String(remainder)
  return verifier === run.slice(-1) ? '' : 'El dígito verificador del RUN no es válido.'
}

export function validateUser(values, { includeRole = false, requirePassword = false } = {}) {
  const errors = {
    run: validateRun(values.run),
    nombre: !String(values.nombre ?? '').trim() ? 'El nombre es obligatorio.' : String(values.nombre).length > 50 ? 'Máximo 50 caracteres.' : '',
    apellidos: !String(values.apellidos ?? '').trim() ? 'Los apellidos son obligatorios.' : String(values.apellidos).length > 100 ? 'Máximo 100 caracteres.' : '',
    correo: validateEmail(values.correo),
    direccion: !String(values.direccion ?? '').trim() ? 'La dirección es obligatoria.' : String(values.direccion).length > 300 ? 'Máximo 300 caracteres.' : '',
    region: !String(values.region ?? '').trim() ? 'Selecciona una región.' : '',
    comuna: !String(values.comuna ?? '').trim() ? 'Selecciona una comuna.' : '',
  }
  if (requirePassword || String(values.password ?? '').length > 0) errors.password = validatePassword(values.password)
  if (includeRole) errors.rol = ['ADMINISTRADOR', 'VENDEDOR', 'CLIENTE'].includes(values.rol) ? '' : 'Selecciona un tipo de usuario.'
  if (values.fechaNacimiento && Number.isNaN(Date.parse(values.fechaNacimiento))) errors.fechaNacimiento = 'La fecha no es válida.'
  return errors
}

export function validateProduct(values) {
  const price = values.precio === '' || values.precio == null ? NaN : Number(values.precio)
  const stock = values.stock === '' || values.stock == null ? NaN : Number(values.stock)
  const critical = values.stockCritico === '' || values.stockCritico == null ? null : Number(values.stockCritico)
  return {
    codigoProducto: !String(values.codigoProducto ?? '').trim() ? 'El código es obligatorio.' : String(values.codigoProducto).trim().length < 3 ? 'Mínimo 3 caracteres.' : '',
    nombre: !String(values.nombre ?? '').trim() ? 'El nombre es obligatorio.' : String(values.nombre).length > 100 ? 'Máximo 100 caracteres.' : '',
    descripcion: String(values.descripcion ?? '').length > 500 ? 'Máximo 500 caracteres.' : '',
    precio: !Number.isFinite(price) || price < 0 ? 'Ingresa un precio igual o superior a $0.' : '',
    stock: !Number.isInteger(stock) || stock < 0 ? 'El stock debe ser un entero igual o superior a 0.' : '',
    stockCritico: critical != null && (!Number.isInteger(critical) || critical < 0) ? 'El stock crítico debe ser un entero igual o superior a 0.' : '',
    categoriaId: values.categoriaId ? '' : 'Selecciona una categoría.',
    imagen: values.imagen && !URL_PATTERN.test(values.imagen) ? 'Ingresa una URL http o https.' : '',
    precioOferta: values.enOferta && (values.precioOferta === '' || values.precioOferta == null) ? 'Indica el precio de oferta.' : values.precioOferta !== '' && values.precioOferta != null && (!Number.isFinite(Number(values.precioOferta)) || Number(values.precioOferta) < 0) ? 'El precio de oferta no puede ser negativo.' : values.enOferta && Number(values.precioOferta) > price ? 'El precio de oferta no puede superar el precio normal.' : '',
  }
}

export function validateContact(values) {
  return {
    nombre: !String(values.nombre ?? '').trim() ? 'El nombre es obligatorio.' : String(values.nombre).length > 100 ? 'Máximo 100 caracteres.' : '',
    correo: validateEmail(values.correo),
    comentario: !String(values.comentario ?? '').trim() ? 'Escribe un comentario.' : String(values.comentario).length > 500 ? 'Máximo 500 caracteres.' : '',
  }
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean)
}
