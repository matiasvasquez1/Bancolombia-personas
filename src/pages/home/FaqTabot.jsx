// Preguntas frecuentes y mini-chat del asistente Tabot.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Accordion from '../../components/ui/Accordion'
import Button from '../../components/ui/Button'
import EstadoCarga from '../../components/ui/EstadoCarga'
import { API_PREGUNTAS } from '../../data/api'
import useFetch from '../../hooks/useFetch'

// Tabot (asistente) + las 4 preguntas más consultadas en acordeón
export default function FaqTabot() {
  // Indica si el mini-chat de Tabot está abierto o cerrado
  const [chat, setChat] = useState(false)
  // Preguntas con fetch desde public/data/preguntas.json (solo se muestran las 4 primeras).
  // Flujo: "Cargando…" mientras llegan; luego el acordeón; si falla, aviso con "Reintentar".
  const { datos: preguntas, cargando, error, reintentar } = useFetch(API_PREGUNTAS)
  return (
    <section className="container section">
      <h2 className="section-title">Respondemos a tus preguntas <Link to="/ayuda">Ver todas las preguntas →</Link></h2>
      <div className="home-faq">
        <div className="home-tabot">
          <div>
            <small>Háblale ahora</small>
            <h3>Resuelve tus dudas preguntándole a Tabot.</h3>
            <Button variante="borde" onClick={() => setChat(!chat)} data-mejora="Mini-chat de Tabot">{chat ? 'Cerrar chat' : 'Conoce más →'}</Button>
            {chat && <p className="home-tabot__msg">🤖 ¡Hola! Soy Tabot. Escribe “certificado”, “clave” o “transferir” en el buscador de arriba y te llevo al trámite.</p>}
          </div>
          <div className="home-tabot__ojo" aria-hidden="true"><i /></div>
        </div>
        {/* Lado derecho: las 4 preguntas más comunes, que se despliegan sin salir de la página */}
        <div>
          <h3 className="home-faq__titulo">Lo más consultado</h3>
          <div data-mejora="Respuestas en acordeón, sin cambiar de página">
            {cargando || error
              ? <EstadoCarga cargando={cargando} error={error} onReintentar={reintentar} />
              : <Accordion items={preguntas.slice(0, 4)} />}
          </div>
        </div>
      </div>
    </section>
  )
}
