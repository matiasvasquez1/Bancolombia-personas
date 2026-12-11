// Logo de Bancolombia; al tocarlo lleva al inicio.
import { Link } from 'react-router-dom'
import styles from './Brand.module.css'
export default function Brand() {
  return <Link to="/" className={styles.marca} aria-label="Ir al inicio"><span className={styles.marcaIcono} />Bancolombia</Link>
}
