import Button from '../../components/ui/Button'

// Tarjeta de trámite tipo acordeón: al abrirla muestra tiempo, costo y el botón Solicitar
export default function TramiteCard({ tramite, abierta, onToggle, onSolicitar }) {
  const t = tramite
  return (
    <article className={`tram-card ${abierta ? 'tram-card--abierta' : ''}`}>
      {t.masUsado && <span className="tram-card__badge" data-mejora="Etiqueta Más usado">MÁS USADO</span>}
      <button className="tram-card__cabeza" onClick={onToggle} aria-expanded={abierta}>
        <span className="tram-card__icono">{t.icono}</span>
        <span className="tram-card__txt"><b>{t.titulo}</b><small>{t.descripcion}</small></span>
        <span className="tram-card__chev">⌄</span>
      </button>
      {abierta && (
        <div className="tram-card__mas" data-mejora="Tiempo y costo antes de solicitar">
          <span>⏱ {t.tiempo} · 💲 {t.costo} · PDF firmado digitalmente</span>
          <Button tamano="sm" onClick={() => onSolicitar(t)}>Solicitar</Button>
        </div>
      )}
    </article>
  )
}
