// Marco de la Sucursal Virtual: si no se ha iniciado sesión, envía al ingreso.
import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { useSession } from '../../context/SessionContext'
import { menuPrincipal } from './Header'
import AcademicBanner from './AcademicBanner'
import Brand from './Brand'
import MejorasToggle from './MejorasToggle'
import styles from './SucursalLayout.module.css'
import headerStyles from './Header.module.css'

// Layout de la Sucursal Virtual (ya logueado). Si no hay sesión, manda al login.
export default function SucursalLayout() {
  const { usuario, logout } = useSession()
  const navigate = useNavigate()
  // Si nadie ha iniciado sesión, no deja ver esta zona y lleva a la pantalla de ingreso
  if (!usuario) return <Navigate to="/sucursal/login" replace />

  return (
    <>
      <AcademicBanner />
      <header className={styles.appHeader}>
        <div className="container">
          <Brand />
          <nav className={headerStyles.headerNav}>{menuPrincipal.map((m) => <NavLink key={m.texto} to={m.ruta} end>{m.texto}</NavLink>)}</nav>
          <NavLink to="/estado-canales" className={headerStyles.chip} data-mejora="Estado del sistema en vivo">● Canales operando con normalidad</NavLink>
          {/* Saludo con el nombre y botón "Salir": borra la sesión y vuelve al inicio */}
          <div className={styles.usuario}>Hola, {usuario.nombre}<span className={styles.avatar}>{usuario.iniciales}</span>
            <button className="link" style={{ background: 'none', border: 0 }} onClick={() => { logout(); navigate('/') }}>Salir</button>
          </div>
        </div>
      </header>
      {/* Aquí se muestra la pantalla que corresponda (cuentas, transferir, etc.) */}
      <main className={styles.appMain}><div className="container"><Outlet /></div></main>
      <MejorasToggle />
    </>
  )
}
