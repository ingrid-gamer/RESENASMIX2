import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listCategories, listProducts } from '../services/api.js'
import { useCart } from '../contexts/CartContext.jsx'
import ProductsGrid from '../components/ProductsGrid.jsx'
import { ErrorNotice, LoadingNotice } from '../components/Notice.jsx'

export default function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()
  useEffect(() => {
    Promise.all([listProducts(), listCategories()]).then(([items, groups]) => { setProducts(items || []); setCategories(groups || []) }).catch((e) => setError(e.message)).finally(() => setLoading(false))
  }, [])
  return <>
    <section className="hero-section container">
      <div className="hero-copy"><p className="eyebrow">JUEGA CON INTENCIÓN / 2026</p><h1>Tu próxima<br /><em>obsesión</em><br />empieza aquí.</h1><p className="hero-description">Videojuegos, consolas y equipo elegido para jugar mejor. Sin ruido. Solo lo que vale la pena.</p><div className="hero-actions"><Link to="/productos" className="button">Explorar tienda <span>↗</span></Link><Link to="/nosotros" className="text-link">Conoce LEVEL-UP</Link></div><div className="hero-index"><span>01 / 04</span><span>SELECCIÓN INDEPENDIENTE · CHILE</span></div></div>
      <div className="hero-visual"><img src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=1400" alt="Setup de videojuegos con consola y pantalla" /><div className="hero-sticker"><span>PLAY</span><b>YOUR<br />OWN<br />WAY.</b></div><div className="hero-caption">HARDWARE / SOFTWARE / CULTURE</div></div>
    </section>
    <section className="ticker-band" aria-label="Servicios LEVEL-UP"><div>JUEGA DIFERENTE <span>✳</span> EQUIPO SELECCIONADO <span>✳</span> NIVEL ARRIBA <span>✳</span> JUEGA DIFERENTE <span>✳</span></div></section>
    <section className="section-pad container"><div className="section-heading split-heading"><div><p className="eyebrow">01 — ENCUENTRA TU PLATAFORMA</p><h2>El setup empieza<br />por una elección.</h2></div><Link to="/categorias" className="text-link">Ver todas las categorías ↗</Link></div><div className="category-bento">{categories.slice(0, 4).map((category, index) => <Link to={`/categorias/${category.id}`} className={`category-tile category-tile-${index + 1}`} key={category.id}><img src={category.imagen || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900'} alt="" /><div><span>0{index + 1} / CATEGORY</span><h3>{category.nombre}</h3><b>↗</b></div></Link>)}</div></section>
    <section className="section-pad featured-section"><div className="container"><div className="section-heading split-heading"><div><p className="eyebrow">02 — SELECCIÓN DEL EQUIPO</p><h2>En el radar.</h2></div><Link to="/productos" className="text-link">Todo el catálogo ↗</Link></div><ErrorNotice error={error} />{loading ? <LoadingNotice /> : <ProductsGrid products={products.slice(0, 4)} onAdd={addToCart} />}</div></section>
    <section className="statement-section"><div className="container"><p className="eyebrow">NO ES SOLO JUGAR</p><p className="statement-copy">Es encontrar <span>tu ritmo</span>, tu mundo, tu próxima historia.</p><Link className="statement-link" to="/nosotros">Nuestra forma de ver el gaming ↗</Link></div></section>
    <section className="video-section container"><div className="video-intro"><p className="eyebrow">03 — PRENDE LA PANTALLA</p><h2>Más que una<br />pausa.</h2><p>Historias, mundos y partidas que se quedan contigo. Elige tu siguiente experiencia.</p><Link to="/blogs" className="text-link">Leer el blog ↗</Link></div><div className="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/RkC0l4iekYo" title="Video de cultura gamer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div></section>
  </>
}
