// Tarjetas con recomendaciones para el usuario.
import Button from '../../components/ui/Button'
import Chip from '../../components/ui/Chip'
import { recomendaciones } from '../../data/home'
import styles from './Recommendations.module.css'

export default function Recommendations() {
  return (
    <section className="container section">
      <h2 className="section-title">Pensando en ti te recomendamos <a href="#productos">Ver más →</a></h2>
      <div className={styles.reco} data-mejora="Bordes redondeados, chips y botones alineados">
        {/* Una tarjeta por recomendación; cada una ocupa el ancho indicado en los datos */}
        {recomendaciones.map((r) => (
          <article key={r.titulo} className={styles.recoCard} style={{ background: r.color, gridColumn: `span ${r.ancho}` }}>
            <div className={styles.recoImg}>{r.icono}</div>
            <div className={styles.recoTxt}>
              <Chip>{r.chip}</Chip>
              <h3>{r.titulo}</h3>
              <p>{r.texto}</p>
              <Button variante="borde" tamano="sm">{r.boton} →</Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
