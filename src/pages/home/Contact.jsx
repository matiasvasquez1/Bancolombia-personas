// Opciones para contactar al banco si aún hay dudas.
import { Link } from 'react-router-dom'
import styles from './Contact.module.css'

// Las tres formas de contacto que se muestran como tarjetas
const opciones = [
  { icono: '📞', texto: 'Prefieres que te llamemos', ruta: '/ayuda#contacto' },
  { icono: '📣', texto: 'Contáctanos por redes', ruta: '/ayuda#contacto' },
  { icono: '📍', texto: 'Puntos de atención', ruta: '/ayuda#contacto' },
]

export default function Contact() {
  return (
    <section className="container section">
      <h2 className="section-title" style={{ justifyContent: 'center' }}>¿Aún tienes dudas?</h2>
      <div className={styles.dudas} data-mejora="Opciones como tarjetas clicables">
        {opciones.map((o) => (
          <Link key={o.texto} to={o.ruta}><span>{o.icono}</span>{o.texto}<b>→</b></Link>
        ))}
      </div>
      <p className={styles.lineas}><Link to="/ayuda#contacto" className="link">Conoce todas las líneas telefónicas →</Link></p>
    </section>
  )
}
