import * as mock from '../data/mockDatabase.js'

export const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1').replace(/\/$/, '')
export const USE_BACKEND = import.meta.env.VITE_USE_BACKEND !== 'false'
export const TOKEN_KEY = 'levelup.token'
export const USER_KEY = 'levelup.user'

function getStoredToken() {
  try { return window.localStorage.getItem(TOKEN_KEY) || '' } catch { return '' }
}

async function request(path, options = {}) {
  const token = getStoredToken()
  let response
  try {
    response = await fetch(`${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`, {
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    })
  } catch (cause) {
    const error = new Error(`No se pudo conectar con ${API_BASE_URL}. Comprueba que el backend esté iniciado.`)
    error.status = 0
    error.cause = cause
    throw error
  }
  const raw = response.status === 204 ? '' : await response.text()
  let payload = null
  if (raw) {
    try { payload = JSON.parse(raw) } catch { payload = raw }
  }
  if (!response.ok) {
    const message = payload?.message || payload?.error || (typeof payload === 'string' ? payload : `Error HTTP ${response.status}`)
    const error = new Error(message)
    error.status = response.status
    error.payload = payload
    throw error
  }
  return payload
}

function mapUser(user) {
  if (!user) return null
  const role = user.rol || user.role || 'CLIENTE'
  return { ...user, role, rol: role, nombreCompleto: [user.nombre, user.apellidos].filter(Boolean).join(' ') }
}
function mapAuth(data) { return { token: data.token, tokenType: data.tokenType || 'Bearer', expiresIn: data.expiresIn, user: mapUser(data.usuario || data.user) } }

export async function loginUser(credentials) {
  if (!USE_BACKEND) return mock.mockLogin(credentials)
  return mapAuth(await request('/auth/login', { method: 'POST', body: JSON.stringify({ correo: credentials.correo || credentials.username, password: credentials.password }) }))
}
export async function registerUser(data) {
  if (!USE_BACKEND) return mock.mockRegister(data)
  return mapAuth(await request('/auth/register', { method: 'POST', body: JSON.stringify(data) }))
}
export async function refreshSession() {
  if (!USE_BACKEND) return null
  return mapAuth(await request('/auth/refresh', { method: 'POST' }))
}
export async function getMe() {
  if (!USE_BACKEND) return mapUser(JSON.parse(window.localStorage.getItem(USER_KEY) || 'null'))
  return mapUser(await request('/auth/me'))
}

export async function listProducts(params = {}) {
  if (!USE_BACKEND) return mock.getProducts(params)
  const query = new URLSearchParams()
  if (params.categoriaId) query.set('categoriaId', params.categoriaId)
  return request(`/productos${query.size ? `?${query}` : ''}`)
}
export async function readProduct(id) { return USE_BACKEND ? request(`/productos/${id}`) : mock.getProductById(id) }
export async function createProduct(data) { return USE_BACKEND ? request('/productos', { method: 'POST', body: JSON.stringify(data) }) : mock.createProduct(data) }
export async function updateProduct(id, data) { return USE_BACKEND ? request(`/productos/${id}`, { method: 'PUT', body: JSON.stringify(data) }) : mock.updateProduct(id, data) }
export async function deleteProduct(id) { return USE_BACKEND ? request(`/productos/${id}`, { method: 'DELETE' }) : mock.deleteProduct(id) }
export async function listOffers() { return USE_BACKEND ? request('/productos/ofertas') : mock.getProducts({ ofertas: true }) }
export async function listCriticalProducts() { return USE_BACKEND ? request('/productos/criticos') : mock.getProducts({ criticos: true }) }

export async function listCategories() { return USE_BACKEND ? request('/categorias') : mock.getCategories() }
export async function readCategory(id) { return USE_BACKEND ? request(`/categorias/${id}`) : mock.getCategoryById(id) }
export async function createCategory(data) { return USE_BACKEND ? request('/categorias', { method: 'POST', body: JSON.stringify(data) }) : mock.createCategory(data) }
export async function updateCategory(id, data) { return USE_BACKEND ? request(`/categorias/${id}`, { method: 'PUT', body: JSON.stringify(data) }) : mock.updateCategory(id, data) }
export async function deleteCategory(id) { return USE_BACKEND ? request(`/categorias/${id}`, { method: 'DELETE' }) : mock.deleteCategory(id) }

export async function listUsers() { return USE_BACKEND ? request('/usuarios') : mock.getUsers() }
export async function readUser(id) { return USE_BACKEND ? request(`/usuarios/${id}`) : mock.getUserById(id) }
export async function createUser(data) { return USE_BACKEND ? request('/usuarios', { method: 'POST', body: JSON.stringify(data) }) : mock.createUser(data) }
export async function updateUser(id, data) { return USE_BACKEND ? request(`/usuarios/${id}`, { method: 'PUT', body: JSON.stringify(data) }) : mock.updateUser(id, data) }
export async function deleteUser(id) { return USE_BACKEND ? request(`/usuarios/${id}`, { method: 'DELETE' }) : mock.deleteUser(id) }
export async function listUserPurchases(id) { return USE_BACKEND ? request(`/usuarios/${id}/compras`) : mock.getPurchasesByUser(id) }

export async function createBoleta(data) { return USE_BACKEND ? request('/boletas', { method: 'POST', body: JSON.stringify(data) }) : mock.createBoleta(data) }
export async function listBoletas() { return USE_BACKEND ? request('/boletas') : mock.getBoletas() }
export async function readBoleta(id) { return USE_BACKEND ? request(`/boletas/${id}`) : mock.getBoletaById(id) }
export async function listMyPurchases() { return USE_BACKEND ? request('/boletas/mis-compras') : mock.getMyPurchases() }

export async function healthCheck() { return USE_BACKEND ? request('/health') : { status: 'MOCK' } }
