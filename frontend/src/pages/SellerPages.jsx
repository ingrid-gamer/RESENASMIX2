import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { listProducts, readProduct, listBoletas, readBoleta } from '../services/api.js'
import { formatPrice, StockStatus } from '../components/ProductCard.jsx'
import { ErrorNotice, LoadingNotice, EmptyNotice } from '../components/Notice.jsx'
import PageHeader from '../components/PageHeader.jsx'

export function SellerProducts() {
  const [products, setProducts] = useState([]); const [error, setError] = useState(''); const [loading, setLoading] = useState(true)
  useEffect(() => { listProducts().then((items) => setProducts(items || [])).catch((e) => setError(e.message)).finally(() => setLoading(false)) }, [])
  return <><PageHeader eyebrow="VENDEDOR / CATÁLOGO" title="Productos." description="Vista de consulta del catálogo. El rol vendedor no puede crear, editar ni eliminar productos." /><section className="container seller-content"><ErrorNotice error={error} />{loading ? <LoadingNotice /> : <div className="seller-list">{products.map((product) => <Link to={`/vendedor/productos/${product.id}`} key={product.id} className="seller-row"><img src={product.imagen} alt="" /><div><strong>{product.nombre}</strong><span>{product.codigoProducto} · {product.categoria?.nombre}</span></div><span>{formatPrice(product.precio)}</span><StockStatus product={product} /><b>↗</b></Link>)}</div>}</section></>
}
export function SellerProductDetail() {
  const { id } = useParams(); const [product, setProduct] = useState(null); const [error, setError] = useState('')
  useEffect(() => { readProduct(id).then(setProduct).catch((e) => setError(e.message)) }, [id])
  if (error) return <div className="container page-content"><ErrorNotice error={error} /></div>
  if (!product) return <div className="container page-content"><LoadingNotice /></div>
  return <><PageHeader eyebrow="VENDEDOR / PRODUCTO" title={product.nombre} description={product.codigoProducto} /><section className="container seller-detail"><img src={product.imagen} alt={product.nombre} /><div><p>{product.descripcion}</p><h2>{formatPrice(product.precio)}</h2><p>Stock: {product.stock}</p><StockStatus product={product} /><p>Categoría: {product.categoria?.nombre}</p><Link className="text-link" to="/vendedor/productos">← Volver a productos</Link></div></section></>
}
export function SellerOrders() {
  const [orders, setOrders] = useState([]); const [error, setError] = useState(''); const [loading, setLoading] = useState(true)
  useEffect(() => { listBoletas().then((data) => setOrders(data || [])).catch((e) => setError(e.message)).finally(() => setLoading(false)) }, [])
  return <><PageHeader eyebrow="VENDEDOR / OPERACIONES" title="Órdenes." description="Consulta las boletas registradas. El vendedor dispone de acceso de solo lectura." /><section className="container seller-content"><ErrorNotice error={error} />{loading ? <LoadingNotice /> : orders.length ? <div className="seller-list order-list">{orders.map((order) => <Link to={`/vendedor/ordenes/${order.id}`} key={order.id} className="seller-row"><div><strong>{order.codigoOrden}</strong><span>{order.nombreCliente} {order.apellidosCliente} · {new Date(order.fecha).toLocaleDateString('es-CL')}</span></div><span>{order.estado}</span><strong>{formatPrice(order.total)}</strong><b>↗</b></Link>)}</div> : <EmptyNotice>No hay órdenes registradas.</EmptyNotice>}</section></>
}
export function SellerOrderDetail() {
  const { id } = useParams(); const [order, setOrder] = useState(null); const [error, setError] = useState('')
  useEffect(() => { readBoleta(id).then(setOrder).catch((e) => setError(e.message)) }, [id])
  if (error) return <div className="container page-content"><ErrorNotice error={error} /></div>
  if (!order) return <div className="container page-content"><LoadingNotice /></div>
  return <><PageHeader eyebrow="VENDEDOR / ORDEN / DETALLE" title={order.codigoOrden} description={`${order.numeroCompra} · ${order.estado}`} /><section className="container seller-content"><div className="receipt-card"><p>{order.nombreCliente} {order.apellidosCliente}</p><p>{order.correoCliente}</p><p>{order.calle}, {order.comuna}, {order.region}</p><div className="receipt-lines">{order.items?.map((item) => <div key={item.id || item.productoId}><span>{item.cantidad} × {item.nombre}</span><strong>{formatPrice(item.subtotal)}</strong></div>)}</div><div className="receipt-total"><span>Total</span><strong>{formatPrice(order.total)}</strong></div></div><Link className="text-link" to="/vendedor/ordenes">← Volver a órdenes</Link></section></>
}
