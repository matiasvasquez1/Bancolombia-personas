// PERSONA 2 · Trámites digitales (Mockup 1b → docs/mockups/tramites.png) · RF-02, RF-03
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import EstadoCarga from '../../components/ui/EstadoCarga'
import TramiteCard from './TramiteCard'
import { coincide } from '../../data/tramites'
import { API_TRAMITES } from '../../data/api'
import useFetch from '../../hooks/useFetch'
import styles from './Tramites.module.css'
import botonStyles from '../../components/ui/Button.module.css'

const beneficios = [
  { icono: '🌐', titulo: 'En línea', texto: 'Gestiona más de 40 solicitudes de forma digital.' },
  { icono: '🛡️', titulo: 'Zona segura', texto: 'Solicita tus documentos de forma segura y en cualquier momento.' },
  { icono: '🙋', titulo: 'Autonomía', texto: 'El trámite depende de tu disponibilidad, no de terceros.' },
  { icono: '⚡', titulo: 'Agilidad', texto: 'Haz tus trámites sin visitar nuestras sucursales.' },
]

export default function Tramites() {
  const [params, setParams] = useSearchParams()
  const [segmento, setSegmento] = useState('personas')
  const [categoria, setCategoria] = useState('todas')
  const [busqueda, setBusqueda] = useState(params.get('q') || '')
  const [abierta, setAbierta] = useState(null)
  const [aviso, setAviso] = useState(null)
  const seccion = useRef(null)

  // Categorías y trámites (Personas y Empresas) llegan con fetch desde public/data/tramites.json.
  // Flujo: mientras cargando, el menú queda sin categorías y la lista muestra "Cargando…";
  // cuando llegan los datos se pintan las tarjetas; si hay error, se muestra el aviso con "Reintentar".
  const { datos, cargando, error, reintentar } = useFetch(API_TRAMITES)
  const categoriasTramites = datos?.categorias ?? []

  // Si llega una búsqueda nueva desde el header (?q=...), se aplica y se baja a los resultados
  useEffect(() => {
    const q = params.get('q')
    if (q !== null) {
      setBusqueda(q); setCategoria('todas')
      seccion.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [params])

  // Cierra el aviso a los 4 segundos
  useEffect(() => {
    if (!aviso) return
    const id = setTimeout(() => setAviso(null), 4000)
    return () => clearTimeout(id)
  }, [aviso])

  const base = (segmento === 'personas' ? datos?.personas : datos?.empresas) ?? []
  const lista = base
    .filter((t) => categoria === 'todas' || t.categoria === categoria)
    .filter((t) => !busqueda.trim() || coincide(t, busqueda))

  const contar = (id) => base.filter((t) => t.categoria === id).length

  const cambiarBusqueda = (v) => {
    setBusqueda(v)
    setParams(v ? { q: v } : {}, { replace: true })
  }

  return (
    <>
      <section className={`container ${styles.hero}`}>
        <div>
          <h1>Sin filas, la nueva forma de gestionar documentos</h1>
          <p>Descarga tus documentos o envíanos los que te solicitamos, todo desde un solo lugar y sin perder tiempo.</p>
          <Button onClick={() => seccion.current?.scrollIntoView({ behavior: 'smooth' })}>Ver trámites ↓</Button>
        </div>
        <div className={styles.heroIl} aria-hidden="true">
          <div className={styles.heroArco} />
          <div className={styles.heroOvalo}><span>👨🏽‍💼</span><span className={styles.heroDoc}>📄</span><span>👩🏻‍💼</span></div>
        </div>
      </section>

      <section ref={seccion} className={styles.seg}>
        <div className="container">
          <h2>Encuentra el trámite según tu segmento</h2>
          <div className={styles.toggle} role="tablist">
            {['personas', 'empresas'].map((s) => (
              <button key={s} role="tab" aria-selected={segmento === s} className={segmento === s ? styles.activo : ''}
                onClick={() => { setSegmento(s); setCategoria('todas'); setAbierta(null) }}>
                {s === 'personas' ? 'Personas' : 'Empresas'}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            <aside className={styles.menu} data-mejora="Contador por categoría">
              <button className={categoria === 'todas' ? styles.activo : ''} onClick={() => setCategoria('todas')}>📋 Todos los trámites <span>{base.length}</span></button>
              {categoriasTramites.map((c) => (
                <button key={c.id} className={categoria === c.id ? styles.activo : ''} onClick={() => setCategoria(c.id)}>
                  {c.icono} {c.nombre} <span>{contar(c.id)}</span>
                </button>
              ))}
              <div className={styles.menuAyuda}><b>¿No encuentras tu trámite?</b><small>Escríbele a Tabot o al chat de soporte.</small></div>
            </aside>

            <div>
              <label className={styles.buscar} data-mejora="Buscador interno en vivo">
                🔍 <input type="search" placeholder="Busca un trámite: certificado, extracto, paz y salvo…" value={busqueda} onChange={(e) => cambiarBusqueda(e.target.value)} aria-label="Buscar trámite" />
              </label>
              {busqueda && datos && <p className={styles.res}>{lista.length} resultado{lista.length !== 1 && 's'} para “{busqueda}” <button onClick={() => cambiarBusqueda('')}>Limpiar</button></p>}
              {cargando || error ? (
                // Mientras llegan los datos o si el fetch falló
                <EstadoCarga cargando={cargando} error={error} onReintentar={reintentar} className={styles.vacio} />
              ) : lista.length === 0 ? (
                <div className={styles.vacio}>😕 No encontramos trámites con esa búsqueda.<br /><small>Prueba con “certificado”, “tarjeta” o “datos”.</small></div>
              ) : (
                <div className={styles.cards} data-mejora="Datos consumidos con fetch">
                  {lista.map((t) => (
                    <TramiteCard key={t.id} tramite={t} abierta={abierta === t.id}
                      onToggle={() => setAbierta(abierta === t.id ? null : t.id)}
                      onSolicitar={(tr) => setAviso(tr)} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className={`container ${styles.banner}`}>
        <div>
          <h3>Carga los soportes de tus quejas y reclamos</h3>
          <p>Adjunta la información para continuar la solicitud que hiciste sobre alguno de nuestros productos o servicios.</p>
          <label className={`${botonStyles.btn} ${botonStyles.btnOscuro} ${styles.bannerFile}`}>Cargar soportes →<input type="file" hidden onChange={(e) => e.target.files[0] && setAviso({ titulo: `Soporte “${e.target.files[0].name}” cargado`, soporte: true })} /></label>
        </div>
        <div className={styles.bannerIl} aria-hidden="true">💻</div>
      </section>

      <section className={`container ${styles.beneficios}`}>
        {beneficios.map((b) => <div key={b.titulo}><i>{b.icono}</i><h4>{b.titulo}</h4><p>{b.texto}</p></div>)}
      </section>

      {aviso && (
        <div className={styles.toast} role="status">
          ✓ {aviso.soporte ? aviso.titulo : <>Solicitud de <b>{aviso.titulo}</b> recibida. {aviso.tiempo === 'Inmediato' ? 'Tu PDF se está descargando.' : `Lo recibirás en ${aviso.tiempo}.`}</>}
          <button onClick={() => setAviso(null)} aria-label="Cerrar">✕</button>
        </div>
      )}
    </>
  )
}
