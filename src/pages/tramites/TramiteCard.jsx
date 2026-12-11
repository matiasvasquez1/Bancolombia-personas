import Button from '../../components/ui/Button'
import styles from './TramiteCard.module.css'

// Tarjeta de trámite tipo acordeón: al abrirla muestra tiempo, costo y el botón Solicitar
export default function TramiteCard({ tramite, abierta, onToggle, onSolicitar }) {
  const t = tramite
  return (
    <article className={`${styles.card} ${abierta ? styles.cardAbierta : ''}`}>
      {t.masUsado && <span className={styles.cardBadge} data-mejora="Etiqueta Más usado">MÁS USADO</span>}
      <button className={styles.cardCabeza} onClick={onToggle} aria-expanded={abierta}>
        <span className={styles.cardIcono}>{t.icono}</span>
        <span className={styles.cardTxt}><b>{t.titulo}</b><small>{t.descripcion}</small></span>
        <span className={styles.cardChev}>⌄</span>
      </button>
      {abierta && (
        <div className={styles.cardMas} data-mejora="Tiempo y costo antes de solicitar">
          <span>⏱ {t.tiempo} · 💲 {t.costo} · PDF firmado digitalmente</span>
          <Button tamano="sm" onClick={() => onSolicitar(t)}>Solicitar</Button>
        </div>
      )}
    </article>
  )
}
