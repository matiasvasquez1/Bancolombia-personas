// PERSONA 3 · Inicio de la Sucursal Virtual: conecta el login con la transferencia
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSession } from '../../context/SessionContext'
import { contactos, movimientos, tarjetas } from '../../data/sucursal'
import { cop } from '../../utils/format'
import styles from './Inicio.module.css'

const accesos = [
  { icono: '↗️', texto: 'Transferir', ruta: '/sucursal/transferir' },
  { icono: '🧾', texto: 'Pagar facturas', ruta: '/sucursal/transferir' },
  { icono: '📄', texto: 'Certificados', ruta: '/tramites' },
  { icono: '🔒', texto: 'Bloquear tarjeta', ruta: '/tramites?q=Bloquear' },
]

export default function Inicio() {
  const { usuario, cuentas } = useSession()
  const [ocultar, setOcultar] = useState(false)          // RNF-05: ocultar saldos
  const ver = (n) => (ocultar ? '$ ••••••' : cop(n))
  const total = cuentas.reduce((s, c) => s + c.saldo, 0)

  return (
    <>
      <div className={styles.top}>
        <div><p className="muted">Mis productos</p><h1>Hola, {usuario.nombre} 👋</h1></div>
        <button className={styles.ojo} data-mejora="Ocultar saldos" onClick={() => setOcultar(!ocultar)}>{ocultar ? '👁 Mostrar saldos' : '🙈 Ocultar saldos'}</button>
      </div>

      <div className={styles.grid}>
        <div>
          <div className={styles.total}>Saldo total disponible <b>{ver(total)}</b></div>
          <div className={styles.cuentas}>
            {cuentas.map((c) => (
              <article key={c.id} className={`${styles.panel} ${styles.cuenta}`}>
                <span className={styles.cuentaIcono}>{c.icono}</span>
                <div><b>{c.tipo}</b><small>{c.numero}{c.exentaGMF && ' · exenta 4x1000'}</small></div>
                <div className={styles.cuentaSaldo}><small>Disponible</small><b>{ver(c.saldo)}</b></div>
              </article>
            ))}
            {tarjetas.map((t) => (
              <article key={t.id} className={`${styles.panel} ${styles.cuenta}`}>
                <span className={styles.cuentaIcono}>{t.icono}</span>
                <div><b>{t.tipo}</b><small>{t.numero} · cupo disponible {ver(t.cupo)}</small></div>
                <div className={styles.cuentaSaldo}><small>Deuda</small><b>{ver(t.deuda)}</b></div>
              </article>
            ))}
          </div>

          <div className={styles.panel}>
            <h3 className={styles.h3}>Últimos movimientos</h3>
            <ul className={styles.movs}>
              {movimientos.map((m) => (
                <li key={m.detalle}><span>{m.fecha}</span><p>{m.detalle}</p><b className={m.valor > 0 ? styles.positivo : ''}>{ocultar ? '••••' : `${m.valor > 0 ? '+' : ''}${cop(m.valor)}`}</b></li>
              ))}
            </ul>
          </div>
        </div>

        <aside>
          <div className={styles.panel}>
            <h3 className={styles.h3}>¿Qué quieres hacer?</h3>
            <div className={styles.accesos}>{accesos.map((a) => <Link key={a.texto} to={a.ruta}><span>{a.icono}</span>{a.texto}</Link>)}</div>
          </div>
          <div className={styles.panel}>
            <h3 className={styles.h3} data-mejora="Contactos frecuentes en 1 clic">Contactos frecuentes</h3>
            {contactos.map((c) => (
              <Link key={c.id} to="/sucursal/transferir" state={{ contactoId: c.id }} className={styles.contacto}>
                <span className={styles.avatar}>{c.nombre[0]}</span><div><b>{c.nombre}</b><small>{c.banco}</small></div><span>→</span>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </>
  )
}
