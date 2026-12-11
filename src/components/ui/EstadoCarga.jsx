// Mensaje de "Cargando…" o de error con botón "Reintentar", para datos que llegan con useFetch.
import Button from './Button'
import './ui.css'

// cargando: muestra el aviso de carga · error: muestra el mensaje y el botón · onReintentar: qué hacer al tocarlo
// className: permite usar la caja de cada página (ej. 'tram-vacio') para que se vea igual que el resto.
export default function EstadoCarga({ cargando, error, onReintentar, className = '' }) {
  if (cargando) return <div className={`estado-carga ${className}`} role="status">⏳ Cargando…</div>
  if (error) {
    return (
      <div className={`estado-carga estado-carga--error ${className}`} role="alert">
        <p>😕 No pudimos cargar la información. <small>({error})</small></p>
        <Button variante="borde" tamano="sm" type="button" onClick={onReintentar}>Reintentar</Button>
      </div>
    )
  }
  return null
}
