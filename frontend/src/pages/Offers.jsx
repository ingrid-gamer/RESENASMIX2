import { useEffect, useState } from 'react'
import { listOffers } from '../services/api.js'
import { useCart } from '../contexts/CartContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ProductsGrid from '../components/ProductsGrid.jsx'
import { ErrorNotice, LoadingNotice } from '../components/Notice.jsx'
export default function Offers() {
  const [products, setProducts] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const { addToCart } = useCart()
  useEffect(() => { listOffers().then((data) => setProducts(data || [])).catch((e) => setError(e.message)).finally(() => setLoading(false)) }, [])
  return <><PageHeader eyebrow="PRECIO ESPECIAL / STOCK LIMITADO" title="Ofertas" description="Selección con precio especial. Las oportunidades cambian; los precios se confirman al comprar." /><section className="container catalog-section"><ErrorNotice error={error} />{loading ? <LoadingNotice /> : <ProductsGrid products={products} onAdd={addToCart} />}</section></>
}
