// Botón flotante que lleva a la ayuda desde cualquier página.
import { Link } from 'react-router-dom'
import styles from './HelpButton.module.css'
export default function HelpButton() {
  return <Link to="/ayuda" className={styles.flotante} data-mejora="Ayuda en 1 clic" aria-label="Ayuda">🎧</Link>
}
