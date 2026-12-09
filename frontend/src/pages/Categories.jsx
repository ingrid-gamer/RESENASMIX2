import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { listCategories, listProducts, readCategory } from '../services/api.js'
import { useCart } from '../contexts/CartContext.jsx'
import ProductsGrid from '../components/ProductsGrid.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { ErrorNotice, LoadingNotice } from '../components/Notice.jsx'
export default function Categories() {
  const { id } = useParams(); const [categories, setCategories] = useState([]); const [category, setCategory] = useState(null); const [products, setProducts] = useState([]); const [error, setError] = useState(''); const [loading, setLoading] = useState(true); const { addToCart } = useCart()
  useEffect(() => { setLoading(true); Promise.all([listCategories(), listProducts(), id ? readCategory(id) : Promise.resolve(null)]).then(([groups, items, selected]) => { setCategories(groups || []); setProducts(items || []); setCategory(selected) }).catch((e) => setError(e.message)).finally(() => setLoading(false)) }, [id])
  if (id) return <><PageHeader eyebrow="CATEGORÍAS / FILTRO" title={category?.nombre || 'Categoría'} description={category?.descripcion || 'Productos de esta familia.'} /><section className="container catalog-section">{loading ? <LoadingNotice /> : <><div className="catalog-toolbar"><Link to="/categorias" className="text-link">← Todas las categorías</Link><span>{products.filter((item) => Number(item.categoria?.id) === Number(id)).length} productos</span></div><ErrorNotice error={error} /><ProductsGrid products={products.filter((item) => Number(item.categoria?.id) === Number(id))} onAdd={addToCart} /></>}</section></>
  return <><PageHeader eyebrow="EXPLORA POR FAMILIA" title="Categorías" description="Cuatro territorios. Una misma obsesión por jugar bien." /><section className="container category-directory">{loading ? <LoadingNotice /> : categories.map((item, index) => <Link to={`/categorias/${item.id}`} key={item.id} className="category-row"><span>0{index + 1}</span><img src={item.imagen || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900'} alt="" /><div><h2>{item.nombre}</h2><p>{item.descripcion}</p></div><b>↗</b></Link>)}<ErrorNotice error={error} /></section></>
}
