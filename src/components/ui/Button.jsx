// Botón reutilizable con los estilos del proyecto.
import { Link } from 'react-router-dom'
import './ui.css'

// variante: 'primario' | 'oscuro' | 'borde' | 'blanco'   tamaño: '' | 'sm' | 'full'
// Si recibe "to", se comporta como link de React Router.
export default function Button({ variante = 'primario', tamano = '', to, children, ...props }) {
  // Arma el estilo según el tipo y tamaño pedidos
  const clase = `btn btn--${variante} ${tamano ? `btn--${tamano}` : ''}`
  // Con destino se comporta como enlace; sin destino, como botón normal
  if (to) return <Link to={to} className={clase} {...props}>{children}</Link>
  return <button className={clase} {...props}>{children}</button>
}
