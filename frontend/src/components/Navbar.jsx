import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import { formatPrice } from './ProductCard.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const links = [['/', 'Home'], ['/productos', 'Productos'], ['/categorias', 'Categorías'], ['/ofertas', 'Ofertas'], ['/nosotros', 'Nosotros'], ['/blogs', 'Blogs'], ['/contacto', 'Contacto']]
export default function Navbar() {
  const { user, isAdmin, isVendedor, isLoading, logout } = useAuth()
  const { count, total } = useCart()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  function search(event) { event.preventDefault(); navigate(`/productos?q=${encodeURIComponent(query)}`); setQuery('') }
  return <header className="site-header">
    <nav className="navbar navbar-expand-xl container-fluid site-nav" aria-label="Navegación principal">
      <Link to={isVendedor ? '/vendedor/productos' : '/'} className="brand-mark"><span className="brand-symbol">L</span><span>LEVEL-UP <b>GAMER</b></span></Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#primaryNav" aria-controls="primaryNav" aria-expanded="false" aria-label="Abrir menú"><span className="navbar-toggler-icon" /></button>
      <div className="collapse navbar-collapse" id="primaryNav">
        {!isLoading && <div className="navbar-nav nav-links me-auto">{isVendedor ? <><NavLink to="/vendedor/productos" className="nav-link">Productos</NavLink><NavLink to="/vendedor/ordenes" className="nav-link">Órdenes</NavLink></> : links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className="nav-link">{label}</NavLink>)}</div>}
        <div className="nav-tools">
          {!isVendedor && <form className="nav-search" onSubmit={search}><label className="visually-hidden" htmlFor="nav-search">Buscar productos</label><input id="nav-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar en la tienda" /><button aria-label="Buscar">↗</button></form>}
          <ThemeToggle />
          {!isVendedor && <Link to="/carrito" className="cart-link">Carrito <span>{count}</span><small>{formatPrice(total)}</small></Link>}
          {user ? <div className="user-nav"><span>{user.nombre || user.nombreCompleto || 'Cuenta'}{isAdmin && <small>ADMIN</small>}{isVendedor && <small>VENDEDOR</small>}</span><Link to={isAdmin ? '/admin' : isVendedor ? '/vendedor/productos' : '/perfil'} className="account-link">Cuenta</Link><button type="button" className="text-button" onClick={logout}>Salir</button></div> : !isLoading && <div className="auth-nav"><Link to="/login">Entrar</Link><Link to="/registro" className="button button-small">Crear cuenta</Link></div>}
        </div>
      </div>
    </nav>
  </header>
}
