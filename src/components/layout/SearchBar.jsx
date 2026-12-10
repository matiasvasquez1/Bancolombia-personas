// Buscador de trámites: sugiere resultados mientras se escribe y se maneja con el teclado.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { buscarTramites } from '../../data/tramites'
import './layout.css'

// Buscador de trámites con sugerencias mientras se escribe (RF-02).
// Teclado: ↑ ↓ para moverse, Enter para abrir, Esc para cerrar.
export default function SearchBar() {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [abierto, setAbierto] = useState(false)
  const navigate = useNavigate()
  const resultados = buscarTramites(q).slice(0, 6)

  const ir = (t) => { setAbierto(false); setQ(''); navigate(`/tramites?q=${encodeURIComponent(t ? t.titulo : q)}`) }

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, resultados.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
    if (e.key === 'Enter' && q.trim()) ir(resultados[sel])
    if (e.key === 'Escape') setAbierto(false)
  }

  return (
    <div className="buscador">
      <span className="buscador__lupa">🔍</span>
      <input
        type="search" value={q} placeholder="¿Qué necesitas hacer? Ej.: certificado bancario, bloquear tarjeta, tarifas…"
        aria-label="Buscar trámites"
        onChange={(e) => { setQ(e.target.value); setSel(0); setAbierto(true) }}
        onKeyDown={onKey} onFocus={() => setAbierto(true)} onBlur={() => setTimeout(() => setAbierto(false), 150)}
      />
      {abierto && q.trim() && (
        <ul className="buscador__lista">
          {resultados.length === 0 && <li className="buscador__vacio">No encontramos “{q}”. Prueba con otra palabra o escríbele a Tabot.</li>}
          {resultados.map((t, i) => (
            <li key={t.id} className={i === sel ? 'sel' : ''}>
              <Link to={`/tramites?q=${encodeURIComponent(t.titulo)}`} onMouseDown={() => ir(t)}>
                <span>{t.icono}</span><span><b>{t.titulo}</b><small>{t.descripcion}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
