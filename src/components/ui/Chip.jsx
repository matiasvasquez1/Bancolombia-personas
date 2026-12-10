import './ui.css'
export default function Chip({ tipo = '', children }) {
  return <span className={`chip ${tipo ? `chip--${tipo}` : ''}`}>{children}</span>
}
