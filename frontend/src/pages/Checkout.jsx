import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import { createBoleta } from '../services/api.js'
import { getComunas, regionesComunas } from '../data/regionesComunas.js'
import { validateContact, hasErrors } from '../utils/validators.js'
import { formatPrice } from '../components/ProductCard.jsx'
import Field from '../components/Field.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { ErrorNotice } from '../components/Notice.jsx'
export default function Checkout() {
  const { user } = useAuth(); const { items, subtotal, discount, total, coupon, clearCart } = useCart(); const navigate = useNavigate()
  const [values, setValues] = useState({ calle: user?.direccion || '', departamento: '', region: user?.region || '', comuna: user?.comuna || '', indicaciones: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const [fieldError, setFieldError] = useState('')
  useEffect(() => { setValues((current) => ({ ...current, calle: user?.direccion || current.calle, region: user?.region || current.region, comuna: user?.comuna || current.comuna })) }, [user])
  function change(event) { setValues((current) => ({ ...current, [event.target.name]: event.target.value, ...(event.target.name === 'region' ? { comuna: '' } : {}) })); setFieldError(''); setError('') }
  async function submit(event) {
    event.preventDefault()
    if (!items.length) { setError('El carrito está vacío.'); return }
    const errors = { calle: !values.calle.trim() ? 'La dirección es obligatoria.' : '', region: !values.region ? 'Selecciona una región.' : '', comuna: !values.comuna ? 'Selecciona una comuna.' : '' }
    setFieldError(Object.values(errors).find(Boolean) || '')
    if (hasErrors(errors)) return
    setBusy(true); setError('')
    try {
      const order = await createBoleta({ ...values, codigoCupon: coupon || '', items: items.map((item) => ({ productoId: item.id, cantidad: item.cantidad })) })
      window.localStorage.setItem('levelup.lastOrder', JSON.stringify(order)); clearCart(); navigate('/compra-exitosa', { state: { order } })
    } catch (e) { window.localStorage.setItem('levelup.purchaseError', e.message); navigate('/compra-error', { state: { error: e.message } }) }
    finally { setBusy(false) }
  }
  if (!items.length) return <div className="container page-content"><h1>No hay productos para comprar.</h1><Link className="text-link" to="/productos">Volver a la tienda ↗</Link></div>
  return <><PageHeader eyebrow="ÚLTIMO PASO / CHECKOUT" title="Datos de entrega." description="Completa la dirección donde recibirás tu pedido." /><section className="container checkout-layout"><form className="editorial-form checkout-form" onSubmit={submit}><div className="checkout-section-title"><span>01</span><div><h2>Información del cliente</h2><p>Datos de la cuenta activa.</p></div></div><div className="customer-summary"><strong>{user?.nombre} {user?.apellidos}</strong><span>{user?.correo}</span></div><div className="checkout-section-title"><span>02</span><div><h2>Dirección de entrega</h2><p>Verifica que la información esté correcta.</p></div></div><Field label="Calle y número" name="calle" value={values.calle} onChange={change} autoComplete="street-address" maxLength={200} /><Field label="Departamento (opcional)" name="departamento" value={values.departamento} onChange={change} maxLength={100} /><Field as="select" label="Región" name="region" value={values.region} onChange={change} options={regionesComunas.map((item) => item.region)} /><Field as="select" label="Comuna" name="comuna" value={values.comuna} onChange={change} disabled={!values.region} options={getComunas(values.region)} /><Field as="textarea" label="Indicaciones (opcional)" name="indicaciones" value={values.indicaciones} onChange={change} rows={3} maxLength={500} /><ErrorNotice error={fieldError || error} /><button type="submit" className="button" disabled={busy}>{busy ? 'Procesando orden…' : `Pagar ahora ${formatPrice(total)} ↗`}</button><p className="form-footnote">El pedido se registra mediante la API y descuenta el stock en una operación transaccional.</p></form><aside className="checkout-summary"><p className="eyebrow">TU PEDIDO</p><h2>{items.length} productos</h2>{items.map((item) => <div className="checkout-line" key={item.id}><span>{item.cantidad} × {item.nombre}</span><strong>{formatPrice(Number(item.enOferta && item.precioOferta != null ? item.precioOferta : item.precio) * item.cantidad)}</strong></div>)}<div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>{discount > 0 && <div className="summary-row discount-row"><span>LEVELUP10</span><strong>−{formatPrice(discount)}</strong></div>}<div className="summary-row total-row"><span>Total</span><strong>{formatPrice(total)}</strong></div></aside></section></>
}
