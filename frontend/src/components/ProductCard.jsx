import { Link } from 'react-router-dom'
import { finalPrice } from '../contexts/CartContext.jsx'

export function formatPrice(value) {
  return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(Number(value) || 0)
}

export function StockStatus({ product }) {
  const critical = product.stockCritico != null && Number(product.stock) <= Number(product.stockCritico)
  return critical ? <span className="stock-warning" role="status">Stock crítico · {product.stock} unidades</span> : <span className="stock-normal">{product.stock} disponibles</span>
}

export function ActionButton({ label = '+', onClick, ariaLabel = 'Acción', disabled = false }) {
  return <button type="button" className="icon-action" onClick={onClick} aria-label={ariaLabel} disabled={disabled}>{label}</button>
}

export default function ProductCard({ product, onAdd }) {
  const price = finalPrice(product)
  return <article className="product-card">
    <Link className="product-image" to={`/productos/${product.id}`} aria-label={`Ver ${product.nombre}`}>
      <img src={product.imagen || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900'} alt={product.nombre} loading="lazy" />
      {Number(product.precio) === 0 && <span className="product-flag">FREE</span>}
      {product.enOferta && Number(product.precio) > 0 && <span className="product-flag">OFERTA</span>}
    </Link>
    <div className="product-card-body">
      <p className="eyebrow">{product.categoria?.nombre || 'LEVEL-UP SELECT'}</p>
      <h3><Link to={`/productos/${product.id}`}>{product.nombre}</Link></h3>
      <div className="product-card-foot">
        <div className="price-block">
          <strong>{price === 0 ? 'FREE' : formatPrice(price)}</strong>
          {product.enOferta && product.precioOferta != null && <del>{formatPrice(product.precio)}</del>}
        </div>
        <ActionButton label="+" onClick={() => onAdd?.(product)} ariaLabel={`Añadir ${product.nombre} al carrito`} disabled={Number(product.stock) <= 0} />
      </div>
    </div>
  </article>
}
