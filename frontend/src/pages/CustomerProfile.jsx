import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import { listMyPurchases } from '../services/api.js'
import { formatPrice } from '../components/ProductCard.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { ErrorNotice, LoadingNotice, EmptyNotice } from '../components/Notice.jsx'
export default function CustomerProfile() {
  const { user } = useAuth(); const [orders, setOrders] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  useEffect(() => { listMyPurchases().then((data) => setOrders(data || [])).catch((e) => setError(e.message)).finally(() => setLoading(false)) }, [])
  return <><PageHeader eyebrow="MI CUENTA / CLIENTE" title="Tu perfil." description="Datos de la sesión e historial de compras." /><section className="container profile-layout"><article className="user-detail-card"><p className="eyebrow">DATOS PERSONALES</p><h2>{user?.nombre} {user?.apellidos}</h2><p>{user?.correo}</p><p>RUN: {user?.run}</p><p>{user?.direccion}, {user?.comuna}, {user?.region}</p><span className="role-tag">{user?.rol}</span></article><article className="profile-orders"><p className="eyebrow">HISTORIAL / COMPRAS</p>{error && <ErrorNotice error={error} />}{loading ? <LoadingNotice /> : orders.length ? orders.map((order) => <div className="profile-order-row" key={order.id}><div><strong>{order.codigoOrden}</strong><small>{new Date(order.fecha).toLocaleDateString('es-CL')} · {order.estado}</small></div><b>{formatPrice(order.total)}</b></div>) : <EmptyNotice>Aún no tienes compras registradas.</EmptyNotice>}<Link className="text-link" to="/productos">Seguir comprando ↗</Link></article></section></>
}
