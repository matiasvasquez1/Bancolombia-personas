// Bloque verde de novedades "Esto también te puede interesar".
import { useState } from 'react'
import Button from '../../components/ui/Button'
import styles from './Interest.module.css'

// Sección del original "Esto también te puede interesar" (bloque verde).
// Mejoras: texto oscuro sobre verde (contraste AA), imagen redondeada y "Conoce más" que despliega el detalle aquí mismo.
export default function Interest() {
  // Indica si el detalle de la noticia está desplegado
  const [abierto, setAbierto] = useState(false)
  return (
    <section className={styles.interes}>
      <div className="container">
        <h2>Esto también te puede interesar</h2>
        <div className={styles.interesGrid}>
          <div className={styles.interesImg} aria-hidden="true">
            <span className={`${styles.interesFranja} ${styles.interesFranja1}`} />
            <span className={`${styles.interesFranja} ${styles.interesFranja2}`} />
            <span className={styles.interesPersonas}>👩🏽‍🦳👨🏻‍🦳</span><span className={styles.interesAsesor}>🧑🏽‍💼</span>
          </div>
          <div data-mejora="Texto oscuro sobre verde (contraste AA)">
            <h3>Novedades sobre tu obligación asociada a la DTF</h3>
            <p>A partir del 1 de enero de 2027, la DTF dejará de ser el indicador de referencia de tus créditos. Tus créditos migrarán a un nuevo indicador.</p>
            {abierto && (
              <ul className={styles.interesMas}>
                <li>✓ No tienes que hacer ningún trámite: el cambio es automático.</li>
                <li>✓ Te avisaremos por correo y en la app el nuevo valor de tu cuota.</li>
                <li>✓ Si tienes dudas, agenda una cita con un asesor.</li>
              </ul>
            )}
            <Button variante="blanco" onClick={() => setAbierto(!abierto)}>{abierto ? 'Ver menos' : 'Conoce más'}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
