import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import AdminLayout from './components/AdminLayout.jsx'
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx'
import { CartProvider } from './contexts/CartContext.jsx'
import { ThemeProvider } from './contexts/ThemeContext.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Categories from './pages/Categories.jsx'
import Offers from './pages/Offers.jsx'
import About from './pages/About.jsx'
import Blogs from './pages/Blogs.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import Contact from './pages/Contact.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import PurchaseSuccess from './pages/PurchaseSuccess.jsx'
import PurchaseFailure from './pages/PurchaseFailure.jsx'
import CustomerProfile from './pages/CustomerProfile.jsx'
import NotFound from './pages/NotFound.jsx'
import { AdminDashboard, AdminProducts, AdminProductEditor, AdminCriticalProducts, AdminCategories, AdminCategoryEditor, AdminUsers, AdminUserEditor, AdminUserHistory, AdminOrders, AdminOrderDetail, AdminReports, AdminProfile, BrandPalettePreview } from './pages/AdminPages.jsx'
import { SellerProducts, SellerProductDetail, SellerOrders, SellerOrderDetail } from './pages/SellerPages.jsx'

function RoleHome() {
  const { isAdmin, isVendedor, isLoading } = useAuth()
  if (isLoading) return <div className="container page-loading">Cargando sesión…</div>
  if (isVendedor) return <Navigate to="/vendedor/productos" replace />
  if (isAdmin) return <Navigate to="/admin" replace />
  return <Home />
}

function RouteTree() {
  return <Routes>
    <Route element={<Layout />}>
      <Route index element={<RoleHome />} />
      <Route path="productos" element={<ProtectedRoute excludeVendedor><Products /></ProtectedRoute>} />
      <Route path="productos/:id" element={<ProtectedRoute excludeVendedor><ProductDetail /></ProtectedRoute>} />
      <Route path="categorias" element={<ProtectedRoute excludeVendedor><Categories /></ProtectedRoute>} />
      <Route path="categorias/:id" element={<ProtectedRoute excludeVendedor><Categories /></ProtectedRoute>} />
      <Route path="ofertas" element={<ProtectedRoute excludeVendedor><Offers /></ProtectedRoute>} />
      <Route path="nosotros" element={<ProtectedRoute excludeVendedor><About /></ProtectedRoute>} />
      <Route path="blogs" element={<ProtectedRoute excludeVendedor><Blogs /></ProtectedRoute>} />
      <Route path="blogs/:id" element={<ProtectedRoute excludeVendedor><BlogDetail /></ProtectedRoute>} />
      <Route path="contacto" element={<ProtectedRoute excludeVendedor><Contact /></ProtectedRoute>} />
      <Route path="login" element={<Login />} />
      <Route path="registro" element={<Register />} />
      <Route path="carrito" element={<ProtectedRoute excludeVendedor><Cart /></ProtectedRoute>} />
      <Route path="checkout" element={<ProtectedRoute roles={['CLIENTE', 'ADMINISTRADOR']}><Checkout /></ProtectedRoute>} />
      <Route path="compra-exitosa" element={<ProtectedRoute roles={['CLIENTE', 'ADMINISTRADOR']}><PurchaseSuccess /></ProtectedRoute>} />
      <Route path="compra-error" element={<ProtectedRoute roles={['CLIENTE', 'ADMINISTRADOR']}><PurchaseFailure /></ProtectedRoute>} />
      <Route path="perfil" element={<ProtectedRoute roles={['CLIENTE']}><CustomerProfile /></ProtectedRoute>} />

      <Route path="admin" element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="ordenes" element={<AdminOrders />} />
        <Route path="ordenes/:id" element={<AdminOrderDetail />} />
        <Route path="productos" element={<AdminProducts />} />
        <Route path="productos/nuevo" element={<AdminProductEditor />} />
        <Route path="productos/criticos" element={<AdminCriticalProducts />} />
        <Route path="productos/:id" element={<AdminProductEditor readOnly />} />
        <Route path="productos/:id/editar" element={<AdminProductEditor />} />
        <Route path="categorias" element={<AdminCategories />} />
        <Route path="categorias/nueva" element={<AdminCategoryEditor />} />
        <Route path="categorias/:id/editar" element={<AdminCategoryEditor />} />
        <Route path="usuarios" element={<AdminUsers />} />
        <Route path="usuarios/nuevo" element={<AdminUserEditor />} />
        <Route path="usuarios/:id" element={<AdminUserEditor readOnly />} />
        <Route path="usuarios/:id/editar" element={<AdminUserEditor />} />
        <Route path="usuarios/:id/compras" element={<AdminUserHistory />} />
        <Route path="reportes" element={<AdminReports />} />
        <Route path="perfil" element={<AdminProfile />} />
        <Route path="marca" element={<BrandPalettePreview />} />
      </Route>

      <Route path="vendedor" element={<ProtectedRoute vendedorOnly><AdminLayout seller /></ProtectedRoute>}>
        <Route index element={<Navigate to="productos" replace />} />
        <Route path="productos" element={<SellerProducts />} />
        <Route path="productos/:id" element={<SellerProductDetail />} />
        <Route path="ordenes" element={<SellerOrders />} />
        <Route path="ordenes/:id" element={<SellerOrderDetail />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
}

export default function App() {
  return <ThemeProvider><AuthProvider><CartProvider><RouteTree /></CartProvider></AuthProvider></ThemeProvider>
}
