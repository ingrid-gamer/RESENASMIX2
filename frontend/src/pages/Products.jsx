import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { listCategories, listProducts } from '../services/api.js'
import { useCart } from '../contexts/CartContext.jsx'
import ProductsGrid from '../components/ProductsGrid.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { ErrorNotice, LoadingNotice } from '../components/Notice.jsx'
export default function Products() {
  const [products, setProducts] = useState([]); const [categories, setCategories] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  const [params, setParams] = useSearchParams(); const [category, setCategory] = useState(params.get('categoria') || ''); const [sort, setSort] = useState('featured'); const [onlyAvailable, setOnlyAvailable] = useState(false)
  const { addToCart } = useCart(); const query = params.get('q') || ''
  useEffect(() => { Promise.all([listProducts(), listCategories()]).then(([items, groups]) => { setProducts(items || []); setCategories(groups || []) }).catch((e) => setError(e.message)).finally(() => setLoading(false)) }, [])
  const filtered = useMemo(() => {
    let items = products.filter((product) => (!category || String(product.categoria?.id) === category) && (!onlyAvailable || product.stock > 0) && `${product.nombre} ${product.descripcion || ''} ${product.categoria?.nombre || ''}`.toLowerCase().includes(query.toLowerCase()))
    if (sort === 'price-asc') items = [...items].sort((a, b) => Number(a.precio) - Number(b.precio))
    if (sort === 'price-desc') items = [...items].sort((a, b) => Number(b.precio) - Number(a.precio))
    if (sort === 'name') items = [...items].sort((a, b) => a.nombre.localeCompare(b.nombre))
    return items
  }, [products, category, onlyAvailable, query, sort])
  function updateCategory(value) { setCategory(value); const next = new URLSearchParams(params); value ? next.set('categoria', value) : next.delete('categoria'); setParams(next) }
  return <><PageHeader eyebrow="CATÁLOGO / 01" title="Productos" description="Una selección para jugar, crear y competir. Encuentra hardware y experiencias para tu espacio." /><section className="container catalog-section"><div className="catalog-toolbar"><span>{filtered.length} productos</span><div className="catalog-filters"><label>Familia<select value={category} onChange={(e) => updateCategory(e.target.value)}><option value="">Todas</option>{categories.map((item) => <option key={item.id} value={item.id}>{item.nombre}</option>)}</select></label><label>Ordenar<select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Destacados</option><option value="price-asc">Menor precio</option><option value="price-desc">Mayor precio</option><option value="name">Nombre A–Z</option></select></label><label className="filter-check"><input type="checkbox" checked={onlyAvailable} onChange={(e) => setOnlyAvailable(e.target.checked)} /> Disponibles</label></div></div><ErrorNotice error={error} />{loading ? <LoadingNotice /> : <ProductsGrid products={filtered} onAdd={addToCart} />}</section></>
}
