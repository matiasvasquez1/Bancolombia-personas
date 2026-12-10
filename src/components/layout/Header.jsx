// Parte de arriba de las páginas: menú con 5 categorías, buscador y botones.
import { Link, NavLink } from 'react-router-dom'
import Brand from './Brand'
import SearchBar from './SearchBar'
import Button from '../ui/Button'
import './layout.css'

// Menú de 5 categorías definido por el card sorting (RF-01).
export const menuPrincipal = [
  { texto: 'Mis Productos', ruta: '/sucursal' },
  { texto: 'Transferencias y Pagos', ruta: '/sucursal/transferir' },
  { texto: 'Certificados', ruta: '/tramites' },
  { texto: 'Seguridad', ruta: '/ayuda#seguridad' },
  { texto: 'Ayuda', ruta: '/ayuda' },
]

export default function Header() {
  return (
    <>
      {/* Franja oscura de arriba: enlaces a otras secciones del banco (Negocios, Blog, etc.) */}
      <div className="topbar">
        <div className="container">
          <nav><b className="activo">Personas</b><a href="#">Negocios</a><a href="#">Negocios especializados ⌄</a><a href="#">Tu360</a><a href="#">Blog</a></nav>
          <nav><a href="#">Transparencia</a><a href="#">Consumidor</a></nav>
        </div>
      </div>
      {/* Encabezado principal: logo, menú de 5 categorías y botones de entrada */}
      <header className="header">
        <div className="container header__fila">
          <Brand />
          <nav className="header__nav" data-mejora="Menú de 5 categorías (card sorting)">
            {menuPrincipal.map((m) => <NavLink key={m.texto} to={m.ruta} end>{m.texto}</NavLink>)}
          </nav>
          <Button variante="oscuro" to="/tramites">Trámites digitales</Button>
          <div className="sv">Sucursal Virtual Personas <Button tamano="sm" to="/sucursal/login">Entrar</Button></div>
        </div>
        {/* Fila del buscador: caja de búsqueda, búsquedas más comunes y estado de los canales */}
        <div className="buscador-fila">
          <div className="container">
            <div style={{ flex: 1 }} data-mejora="Buscador de trámites con sugerencias"><SearchBar /></div>
            <span className="mas-buscado" data-mejora="Más buscados en 1 clic">Más buscado:
              <Link to="/tramites?q=Certificado%20bancario">Certificado bancario</Link>
              <Link to="/tramites?q=Bloquear">Bloquear tarjeta</Link>
            </span>
            <Link to="/estado-canales" className="estado-chip" data-mejora="Estado del sistema en vivo">● Canales operando con normalidad</Link>
          </div>
        </div>
      </header>
    </>
  )
}
