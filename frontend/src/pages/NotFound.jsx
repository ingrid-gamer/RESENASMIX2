import { Link } from 'react-router-dom'
export default function NotFound() { return <section className="container not-found"><p className="eyebrow">ERROR 404 / FUERA DE MAPA</p><h1>Esta ruta<br /><em>no existe.</em></h1><Link className="button" to="/">Volver al inicio ↗</Link></section> }
