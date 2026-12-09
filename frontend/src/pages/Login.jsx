import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import LoginForm from '../components/LoginForm.jsx'
export default function Login() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  async function submit(values) {
    setBusy(true)
    setError('')
    try {
      const user = await login(values)
      const destination = user.rol === 'VENDEDOR' ? '/vendedor/productos' : user.rol === 'ADMINISTRADOR' ? '/admin' : location.state?.from || '/'
      navigate(destination, { replace: true })
    } catch (cause) {
      setError(cause.message)
    } finally {
      setBusy(false)
    }
  }
  return <section className="auth-shell"><div className="auth-panel"><p className="eyebrow">LEVEL-UP GAMER / ACCESO</p><h1>Vuelve al<br /><em>juego.</em></h1><p>Ingresa a tu cuenta para continuar.</p>{location.state?.message && <div className="notice notice-success">{location.state.message}</div>}<LoginForm onSubmit={submit} busy={busy} errorMessage={error} /><p className="auth-bottom">¿Aún no tienes cuenta? <Link to="/registro">Crear cuenta</Link></p><div className="demo-accounts"><small>DEMO BACKEND</small><span>admin@duoc.cl · admin123</span><span>vendedor@duoc.cl · vend1234</span><span>cliente@gmail.com · clie1234</span></div></div><div className="auth-visual"><img src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=1200" alt="Setup gamer" /><span>PLAY / REPEAT / LEVEL-UP</span></div></section>
}
