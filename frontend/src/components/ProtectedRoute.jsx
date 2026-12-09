import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
export default function ProtectedRoute({ children, roles, adminOnly = false, vendedorOnly = false, excludeVendedor = false }) {
  const { user, isAdmin, isVendedor, isLoading } = useAuth()
  if (isLoading) return <div className="container page-loading">Comprobando sesión…</div>
  const protectedAccess = adminOnly || vendedorOnly || (roles?.length > 0)
  if (protectedAccess && !user) return <Navigate to="/login" replace />
  if ((adminOnly || roles?.includes('ADMINISTRADOR')) && !isAdmin) return <Navigate to={isVendedor ? '/vendedor/productos' : '/'} replace />
  if (vendedorOnly && !isVendedor) return <Navigate to={isAdmin ? '/admin' : '/'} replace />
  if (roles?.length && !roles.includes(user?.rol || user?.role)) return <Navigate to={isVendedor ? '/vendedor/productos' : '/'} replace />
  if (excludeVendedor && isVendedor) return <Navigate to="/vendedor/productos" replace />
  return children
}
