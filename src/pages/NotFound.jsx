// Pantalla que aparece cuando la dirección visitada no existe.
// PERSONA 1 · Página 404
import Button from '../components/ui/Button'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <div className={`container ${styles.error404}`}>
      <h1>404</h1>
      <h2 style={{ fontWeight: 400, margin: '12px 0 6px' }}>No encontramos esta página</h2>
      <p className="muted">Usa el buscador de arriba o elige una opción:</p>
      <div className={styles.error404Sug}>
        <Button to="/">Ir al inicio</Button>
        <Button variante="borde" to="/tramites">Trámites digitales</Button>
        <Button variante="borde" to="/ayuda">Centro de ayuda</Button>
      </div>
    </div>
  )
}
