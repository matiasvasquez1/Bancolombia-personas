import { Link } from 'react-router-dom'
import './ui.css'

// variante: 'primario' | 'oscuro' | 'borde' | 'blanco'   tamaño: '' | 'sm' | 'full'
// Si recibe "to", se comporta como link de React Router.
export default function Button({ variante = 'primario', tamano = '', to, children, ...props }) {
  const clase = `btn btn--${variante} ${tamano ? `btn--${tamano}` : ''}`
  if (to) return <Link to={to} className={clase} {...props}>{children}</Link>
  return <button className={clase} {...props}>{children}</button>
}
