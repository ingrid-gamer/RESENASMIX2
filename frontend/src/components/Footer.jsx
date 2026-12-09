import { useState } from 'react'
import { Link } from 'react-router-dom'
export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  function subscribe(event) { event.preventDefault(); if (email.trim()) setSent(true) }
  return <footer className="site-footer">
    <div className="container footer-top">
      <div><Link to="/" className="brand-mark footer-brand"><span className="brand-symbol">L</span><span>LEVEL-UP <b>GAMER</b></span></Link><p>Una selección curada para jugar, crear y competir.</p></div>
      <div className="footer-links"><span className="eyebrow">EXPLORA</span><Link to="/productos">Productos</Link><Link to="/categorias">Categorías</Link><Link to="/ofertas">Ofertas</Link><Link to="/nosotros">Nosotros</Link></div>
      <div className="footer-news"><span className="eyebrow">NEWSLETTER</span><h3>Señal directa al siguiente nivel.</h3><form onSubmit={subscribe}><label className="visually-hidden" htmlFor="newsletter-email">Correo electrónico</label><input id="newsletter-email" type="email" required placeholder="Tu correo electrónico" value={email} onChange={(event) => setEmail(event.target.value)} /><button className="button" type="submit">Suscribirme ↗</button></form>{sent && <p className="form-success">Suscripción registrada para {email}.</p>}</div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} LEVEL-UP GAMER</span><span>Diseñado para quienes juegan en serio.</span><Link to="/contacto">Contacto</Link></div>
  </footer>
}
