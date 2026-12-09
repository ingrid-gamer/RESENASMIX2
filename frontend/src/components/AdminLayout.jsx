import { NavLink, Link, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
const adminLinks = [['/admin', 'Resumen'], ['/admin/ordenes', 'Órdenes / boletas'], ['/admin/productos', 'Productos'], ['/admin/productos/criticos', 'Stock crítico'], ['/admin/categorias', 'Categorías'], ['/admin/usuarios', 'Usuarios'], ['/admin/reportes', 'Reportes'], ['/admin/perfil', 'Perfil'], ['/admin/marca', 'Paleta de marca']]
export default function AdminLayout({ seller = false }) {
  const { logout, user } = useAuth()
  const links = seller ? [['/vendedor/productos', 'Productos'], ['/vendedor/ordenes', 'Órdenes']] : adminLinks
  return <div className="admin-shell container-fluid"><aside className="admin-sidebar"><Link className="brand-mark admin-brand" to="/"><span className="brand-symbol">L</span><span>LEVEL-UP <b>GAMER</b></span></Link><p className="eyebrow">{seller ? 'PANEL VENDEDOR' : 'PANEL ADMINISTRATIVO'}</p><nav>{links.map(([to, label]) => <NavLink key={to} end={to === '/admin' || to === '/vendedor/productos'} to={to}>{label}</NavLink>)}</nav><div className="admin-sidebar-bottom"><span>{user?.nombre} {user?.apellidos}</span><Link to="/">Volver a tienda ↗</Link><button type="button" className="text-button" onClick={logout}>Cerrar sesión</button></div></aside><section className="admin-content"><Outlet /></section></div>
}
