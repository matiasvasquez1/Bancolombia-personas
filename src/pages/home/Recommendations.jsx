// Tarjetas con recomendaciones para el usuario.
import Button from '../../components/ui/Button'
import Chip from '../../components/ui/Chip'
import { recomendaciones } from '../../data/home'

export default function Recommendations() {
  return (
    <section className="container section">
      <h2 className="section-title">Pensando en ti te recomendamos <a href="#productos">Ver más →</a></h2>
      <div className="home-reco" data-mejora="Bordes redondeados, chips y botones alineados">
        {/* Una tarjeta por recomendación; cada una ocupa el ancho indicado en los datos */}
        {recomendaciones.map((r) => (
          <article key={r.titulo} className="home-reco__card" style={{ background: r.color, gridColumn: `span ${r.ancho}` }}>
            <div className="home-reco__img">{r.icono}</div>
            <div className="home-reco__txt">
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
