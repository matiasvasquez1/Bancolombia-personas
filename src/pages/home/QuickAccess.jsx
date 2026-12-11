// Fila de 6 accesos rápidos a lo más usado.
import { Link } from 'react-router-dom'
import { accesosRapidos } from '../../data/home'
import styles from './QuickAccess.module.css'

// Barra de 6 accesos rápidos visible sin hacer scroll (RF-03)
export default function QuickAccess() {
  return (
    <nav className="container" aria-label="Accesos rápidos">
      <div className={styles.accesos} data-mejora="Bloquear tarjeta y Tarifas a la vista">
        {/* Un botón por cada acceso; el primero (Certificados) se resalta */}
        {accesosRapidos.map((a, i) => (
          <Link key={a.texto} to={a.ruta} className={i === 0 ? styles.destacado : ''}>
            <span className={styles.accesosIcono}>{a.icono}</span>{a.texto}
          </Link>
        ))}
      </div>
    </nav>
  )
}
