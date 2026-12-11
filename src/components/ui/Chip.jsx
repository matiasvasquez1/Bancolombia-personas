import styles from './Chip.module.css'
// Etiqueta pequeña de color para marcar o clasificar algo.
export default function Chip({ tipo = '', children }) {
  return <span className={`${styles.chip} ${tipo ? styles[`chip${tipo[0].toUpperCase()}${tipo.slice(1)}`] : ''}`}>{children}</span>
}
