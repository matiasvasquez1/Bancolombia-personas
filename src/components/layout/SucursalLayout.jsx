import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { useSession } from '../../context/SessionContext'
import { menuPrincipal } from './Header'
import AcademicBanner from './AcademicBanner'
import Brand from './Brand'
import MejorasToggle from './MejorasToggle'
import './layout.css'

// Layout de la Sucursal Virtual (ya logueado). Si no hay sesión, manda al login.
export default function SucursalLayout() {
  const { usuario, logout } = useSession()
  const navigate = useNavigate()
  if (!usuario) return <Navigate to="/sucursal/login" replace />

  return (
    <>
      <AcademicBanner />
      <header className="app-header">
        <div className="container">
          <Brand />
          <nav className="header__nav">{menuPrincipal.map((m) => <NavLink key={m.texto} to={m.ruta} end>{m.texto}</NavLink>)}</nav>
          <NavLink to="/estado-canales" className="estado-chip" data-mejora="Estado del sistema en vivo">● Canales operando con normalidad</NavLink>
          <div className="usuario">Hola, {usuario.nombre}<span className="avatar">{usuario.iniciales}</span>
            <button className="link" style={{ background: 'none', border: 0 }} onClick={() => { logout(); navigate('/') }}>Salir</button>
          </div>
        </div>
      </header>
      <main className="app-main"><div className="container"><Outlet /></div></main>
      <MejorasToggle />
    </>
  )
}
