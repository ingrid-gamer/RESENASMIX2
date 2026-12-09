import ProductCard from './ProductCard.jsx'

export default function ProductsGrid({ products = [], onAdd }) {
  if (!products.length) return <div className="empty-state"><span className="eyebrow">SIN RESULTADOS</span><h3>No encontramos productos</h3><p>Prueba con otro filtro o vuelve al catálogo completo.</p></div>
  return <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div>
}
