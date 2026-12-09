const KEYS = { products: 'levelup.mock.products', categories: 'levelup.mock.categories', users: 'levelup.mock.users', boletas: 'levelup.mock.boletas' }

export const initialCategories = [
  { id: 1, nombre: 'Videojuegos', descripcion: 'Juegos digitales para PC y consolas', imagen: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900' },
  { id: 2, nombre: 'Consolas', descripcion: 'Plataformas para jugar en casa y en movimiento', imagen: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=900' },
  { id: 3, nombre: 'Periféricos', descripcion: 'Teclados, mouse, audífonos y micrófonos', imagen: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=900' },
  { id: 4, nombre: 'Accesorios', descripcion: 'Controles, soportes y complementos', imagen: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=900' },
]

export const initialProducts = [
  { id: 1, codigoProducto: 'VG-PS5-001', nombre: "Ghost of Tsushima Director's Cut", descripcion: 'Aventura de acción ambientada en la isla de Tsushima. Explora un mundo abierto, domina la katana y protege tu hogar.', precio: 52990, stock: 9, stockCritico: 5, enOferta: false, precioOferta: null, categoria: initialCategories[0], imagen: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000' },
  { id: 2, codigoProducto: 'VG-PC-002', nombre: 'Cyberpunk 2077', descripcion: 'RPG de mundo abierto ambientado en Night City, una metrópolis obsesionada con el poder y las modificaciones corporales.', precio: 39990, stock: 2, stockCritico: 3, enOferta: false, precioOferta: null, categoria: initialCategories[0], imagen: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1000' },
  { id: 3, codigoProducto: 'CN-SW-003', nombre: 'Nintendo Switch OLED', descripcion: 'Consola híbrida con pantalla OLED de 7 pulgadas y modos televisor, sobremesa y portátil.', precio: 329990, stock: 4, stockCritico: 2, enOferta: false, precioOferta: null, categoria: initialCategories[1], imagen: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=1000' },
  { id: 4, codigoProducto: 'AC-PS5-004', nombre: 'Control inalámbrico DualSense', descripcion: 'Control inalámbrico con respuesta háptica y gatillos adaptativos para PlayStation 5.', precio: 74990, stock: 1, stockCritico: 2, enOferta: false, precioOferta: null, categoria: initialCategories[3], imagen: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=1000' },
  { id: 5, codigoProducto: 'PF-HX-005', nombre: 'HyperX Cloud Stinger 2', descripcion: 'Audífonos gamer con micrófono abatible, sonido envolvente y estructura ligera.', precio: 59990, stock: 12, stockCritico: 4, enOferta: true, precioOferta: 49990, categoria: initialCategories[2], imagen: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=1000' },
  { id: 6, codigoProducto: 'VG-PC-006', nombre: 'Elden Ring', descripcion: 'Aventura de rol y acción en un vasto mundo de fantasía oscura.', precio: 45990, stock: 15, stockCritico: 5, enOferta: true, precioOferta: 37990, categoria: initialCategories[0], imagen: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1000' },
  { id: 7, codigoProducto: 'VG-FREE-007', nombre: 'Apex Legends - Acceso digital', descripcion: 'Acceso gratuito a un shooter competitivo por escuadrones.', precio: 0, stock: 50, stockCritico: 10, enOferta: false, precioOferta: null, categoria: initialCategories[0], imagen: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000' },
  { id: 8, codigoProducto: 'PF-KB-008', nombre: 'Teclado mecánico compacto', descripcion: 'Teclado mecánico compacto para escritorio gamer, con switches táctiles.', precio: 34990, stock: 20, stockCritico: 5, enOferta: false, precioOferta: null, categoria: initialCategories[2], imagen: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=1000' },
]

export const initialUsers = [
  { id: 1, run: '111111111', nombre: 'Admin', apellidos: 'LEVEL-UP', correo: 'admin@duoc.cl', password: 'admin123', direccion: 'Dirección de demostración', region: 'Región Metropolitana de Santiago', comuna: 'Santiago', rol: 'ADMINISTRADOR' },
  { id: 2, run: '222222222', nombre: 'Vendedor', apellidos: 'Demo', correo: 'vendedor@duoc.cl', password: 'vend1234', direccion: 'Dirección de demostración', region: 'Región Metropolitana de Santiago', comuna: 'Providencia', rol: 'VENDEDOR' },
  { id: 3, run: '123456785', nombre: 'Cliente', apellidos: 'Demo', correo: 'cliente@gmail.com', password: 'clie1234', direccion: 'Av. Providencia 123', region: 'Región Metropolitana de Santiago', comuna: 'Providencia', rol: 'CLIENTE' },
]

function clone(value) { return JSON.parse(JSON.stringify(value)) }
function read(key, fallback) {
  try { const stored = window.localStorage.getItem(key); return stored ? JSON.parse(stored) : clone(fallback) } catch { return clone(fallback) }
}
function write(key, data) { window.localStorage.setItem(key, JSON.stringify(data)); return data }
function nextId(items) { return Math.max(0, ...items.map((item) => Number(item.id) || 0)) + 1 }
export function getCategories() { return read(KEYS.categories, initialCategories) }
export function getCategoryById(id) { return getCategories().find((item) => Number(item.id) === Number(id)) }
export function createCategory(data) { const list = getCategories(); return write(KEYS.categories, [...list, { ...data, id: nextId(list) }]).at(-1) }
export function updateCategory(id, data) { const list = getCategories().map((item) => Number(item.id) === Number(id) ? { ...item, ...data, id: item.id } : item); write(KEYS.categories, list); return list.find((item) => Number(item.id) === Number(id)) }
export function deleteCategory(id) { return write(KEYS.categories, getCategories().filter((item) => Number(item.id) !== Number(id))) }
export function getProducts({ categoriaId, ofertas = false, criticos = false } = {}) {
  let products = read(KEYS.products, initialProducts)
  if (categoriaId) products = products.filter((item) => Number(item.categoria?.id || item.categoriaId) === Number(categoriaId))
  if (ofertas) products = products.filter((item) => item.enOferta)
  if (criticos) products = products.filter((item) => item.stockCritico != null && Number(item.stock) <= Number(item.stockCritico))
  return products
}
export function getProductById(id) { return getProducts().find((item) => Number(item.id) === Number(id)) }
export function createProduct(data) { const list = getProducts(); const category = getCategoryById(data.categoriaId); const item = { ...data, categoria: category, id: nextId(list), enOferta: Boolean(data.enOferta) }; write(KEYS.products, [...list, item]); return item }
export function updateProduct(id, data) { const list = getProducts().map((item) => Number(item.id) === Number(id) ? { ...item, ...data, categoria: getCategoryById(data.categoriaId) || item.categoria, id: item.id } : item); write(KEYS.products, list); return list.find((item) => Number(item.id) === Number(id)) }
export function deleteProduct(id) { return write(KEYS.products, getProducts().filter((item) => Number(item.id) !== Number(id))) }
function getStoredUsers() { return read(KEYS.users, initialUsers) }
export function getUsers() { return getStoredUsers().map(({ password: _password, ...user }) => user) }
export function getUserById(id) { const { password: _password, ...user } = getStoredUsers().find((item) => Number(item.id) === Number(id)) || {}; return user.id ? user : null }
export function createUser(data) { const list = getStoredUsers(); const user = { ...data, id: nextId(list) }; write(KEYS.users, [...list, user]); return getUserById(user.id) }
export function updateUser(id, data) { const list = getStoredUsers().map((item) => Number(item.id) === Number(id) ? { ...item, ...data, id: item.id, password: data.password || item.password } : item); write(KEYS.users, list); return getUserById(id) }
export function deleteUser(id) { return write(KEYS.users, getStoredUsers().filter((item) => Number(item.id) !== Number(id))) }
export function mockLogin({ correo, username, password }) {
  const email = correo || username
  const user = getStoredUsers().find((item) => item.correo.toLowerCase() === String(email).toLowerCase() && item.password === password)
  if (!user) throw new Error('Correo o contraseña incorrectos.')
  const { password: _ignored, ...safeUser } = user
  return { token: `mock-${user.id}-${Date.now()}`, user: { ...safeUser, nombreCompleto: `${user.nombre} ${user.apellidos}` } }
}
export function mockRegister(data) {
  const list = getStoredUsers()
  if (list.some((item) => item.correo.toLowerCase() === data.correo.toLowerCase())) throw new Error('El correo ya está registrado.')
  const user = { ...data, id: nextId(list), rol: 'CLIENTE' }
  write(KEYS.users, [...list, user])
  return mockLogin({ correo: user.correo, password: user.password })
}
export function getBoletas() { return read(KEYS.boletas, []) }
export function getBoletaById(id) { return getBoletas().find((item) => Number(item.id) === Number(id) || item.codigoOrden === id) }
export function getPurchasesByUser(id) { return getBoletas().filter((item) => Number(item.usuarioId) === Number(id)) }
export function getMyPurchases() { const user = JSON.parse(window.localStorage.getItem('levelup.user') || 'null'); return user ? getPurchasesByUser(user.id) : [] }
export function createBoleta(data) {
  const products = getProducts()
  const items = data.items.map((line) => {
    const product = products.find((item) => Number(item.id) === Number(line.productoId))
    if (!product) throw new Error('Producto no encontrado.')
    if (Number(product.stock) < Number(line.cantidad)) throw new Error(`Stock insuficiente para ${product.nombre}.`)
    product.stock -= Number(line.cantidad)
    const unit = Number(product.enOferta && product.precioOferta != null ? product.precioOferta : product.precio)
    return { productoId: product.id, codigoProducto: product.codigoProducto, nombre: product.nombre, cantidad: line.cantidad, precioUnitario: unit, subtotal: unit * line.cantidad }
  })
  write(KEYS.products, products)
  const user = JSON.parse(window.localStorage.getItem('levelup.user') || 'null')
  const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0)
  const discount = data.codigoCupon === 'LEVELUP10' ? Math.round(subtotal * 0.1) : 0
  const id = nextId(getBoletas())
  const order = { id, codigoOrden: `ORDER${String(Date.now()).slice(-10)}`, numeroCompra: `#${new Date().toISOString().slice(0, 10).replaceAll('-', '')}${String(id).padStart(5, '0')}`, fecha: new Date().toISOString(), usuarioId: user?.id, nombreCliente: user?.nombre, apellidosCliente: user?.apellidos, correoCliente: user?.correo, calle: data.calle, departamento: data.departamento, region: data.region, comuna: data.comuna, indicaciones: data.indicaciones, subtotal, descuento: discount, total: subtotal - discount, estado: 'EXITOSA', items }
  write(KEYS.boletas, [...getBoletas(), order])
  return order
}
export function resetMockData() { Object.values(KEYS).forEach((key) => window.localStorage.removeItem(key)) }
