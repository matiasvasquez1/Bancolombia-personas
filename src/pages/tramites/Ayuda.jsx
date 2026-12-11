// PERSONA 2 · Centro de ayuda: preguntas con buscador y categorías, seguridad y contacto
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Accordion from '../../components/ui/Accordion'
import Button from '../../components/ui/Button'
import EstadoCarga from '../../components/ui/EstadoCarga'
import { API_PREGUNTAS } from '../../data/api'
import useFetch from '../../hooks/useFetch'
import styles from './Ayuda.module.css'
import tramStyles from './Tramites.module.css'

const consejos = [
  { icono: '🔑', titulo: 'Nunca compartas tu Clave Dinámica', texto: 'Ningún asesor te la pedirá por llamada, chat ni correo.' },
  { icono: '🔗', titulo: 'Entra siempre escribiendo la dirección', texto: 'No abras la Sucursal Virtual desde links que lleguen por mensaje.' },
  { icono: '📱', titulo: 'Activa las notificaciones', texto: 'Así te enteras al instante de cada movimiento en tus productos.' },
  { icono: '🚨', titulo: '¿Algo raro? Bloquea de una', texto: 'Usa "Bloquear tarjeta" en los accesos rápidos. Es inmediato y gratis.' },
]

const normalizar = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function Ayuda() {
  const [cat, setCat] = useState('Todas')
  const [q, setQ] = useState('')
  const [form, setForm] = useState({ nombre: '', celular: '', horario: 'Mañana' })
  const [enviado, setEnviado] = useState(false)
  const { hash } = useLocation()

  // Preguntas frecuentes con fetch desde public/data/preguntas.json.
  // Flujo: mientras cargando se ve "Cargando…" en lugar del acordeón; al llegar los datos
  // se arman las categorías y la lista; si hay error, aviso con botón "Reintentar".
  const { datos: preguntas, cargando, error, reintentar } = useFetch(API_PREGUNTAS)
  const categorias = ['Todas', ...new Set((preguntas ?? []).map((p) => p.categoria))]

  // Bajar a la sección cuando se llega con #seguridad o #contacto
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  const lista = (preguntas ?? [])
    .filter((p) => cat === 'Todas' || p.categoria === cat)
    .filter((p) => normalizar(p.pregunta + p.respuesta).includes(normalizar(q)))

  const celularValido = /^3\d{9}$/.test(form.celular)
  const enviar = (e) => { e.preventDefault(); if (form.nombre && celularValido) setEnviado(true) }

  return (
    <div className="container">
      <section className="section">
        <h1 className={styles.titulo}>Centro de ayuda</h1>
        <p className="muted">Encuentra respuestas rápidas o habla con nosotros.</p>
        <label className={styles.buscar}>🔍 <input type="search" placeholder="Escribe tu pregunta: clave, extracto, tarifas…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar pregunta" /></label>
        <div className={styles.cats} data-mejora="Filtro por categoría + buscador">{categorias.map((c) => <button key={c} className={cat === c ? styles.activo : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
        {cargando || error ? <EstadoCarga cargando={cargando} error={error} onReintentar={reintentar} className={tramStyles.vacio} />
          : lista.length ? <Accordion key={cat + q} items={lista} abiertoInicial={q ? 0 : null} /> : <div className={tramStyles.vacio}>No hay preguntas con “{q}”. Escríbenos abajo y te ayudamos.</div>}
      </section>

      <section id="seguridad" className="section">
        <h2 className="section-title">Seguridad: cuida tu plata</h2>
        <div className={styles.consejos}>{consejos.map((c) => <div key={c.titulo}><i>{c.icono}</i><h4>{c.titulo}</h4><p>{c.texto}</p></div>)}</div>
      </section>

      <section id="contacto" className={`section ${styles.contacto}`} data-mejora="Formulario Te llamamos con validación">
        <div>
          <h2 className="section-title">¿Prefieres que te llamemos?</h2>
          {enviado ? (
            <div className={styles.ok}>✓ ¡Listo, {form.nombre.split(' ')[0]}! Te llamaremos en la {form.horario.toLowerCase()} al {form.celular}.</div>
          ) : (
            <form onSubmit={enviar} className={styles.form} noValidate>
              <label>Nombre<input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Tu nombre" /></label>
              <label>Celular<input value={form.celular} onChange={(e) => setForm({ ...form, celular: e.target.value.replace(/\D/g, '').slice(0, 10) })} placeholder="3001234567" inputMode="numeric" />
                {form.celular && !celularValido && <small className={styles.error}>Debe tener 10 dígitos y empezar por 3.</small>}</label>
              <label>Horario<select value={form.horario} onChange={(e) => setForm({ ...form, horario: e.target.value })}><option>Mañana</option><option>Tarde</option><option>Noche</option></select></label>
              <Button disabled={!form.nombre || !celularValido}>Solicitar llamada</Button>
            </form>
          )}
        </div>
        <div className={styles.canales}>
          <h3>Otros canales</h3>
          <p>💬 Chat con Tabot · 24/7</p><p>📣 Redes sociales · respuesta en 2 h</p><p>📍 Puntos de atención · lun a vie, 8 a. m. a 4 p. m.</p><p>☎️ Línea gratuita nacional</p>
        </div>
      </section>
    </div>
  )
}
