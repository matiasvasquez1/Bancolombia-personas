// PERSONA 3 · Éxito y error controlado (Mockup 4 → docs/mockups/resultado.png) · RF-12, RF-13, RF-14
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useSession } from '../../context/SessionContext'
import { canales } from '../../data/sucursal'
import { cop } from '../../utils/format'
import Button from '../../components/ui/Button'
import styles from './Resultado.module.css'
import trfStyles from './Transferencia.module.css'

export default function Resultado() {
  const { transferencia: t } = useSession()
  const [copiado, setCopiado] = useState(false)
  const [compartido, setCompartido] = useState(false)
  const navigate = useNavigate()

  if (!t) return <Navigate to="/sucursal" replace />

  const copiar = async () => {
    try { await navigator.clipboard.writeText(t.caso) } catch { /* sin permiso de portapapeles */ }
    setCopiado(true); setTimeout(() => setCopiado(false), 2000)
  }

  const compartir = async () => {
    const texto = `Comprobante ${t.comprobante}: envié ${cop(t.valor)} a ${t.destino} el ${t.fecha}.`
    if (navigator.share) { try { await navigator.share({ title: 'Comprobante', text: texto }) } catch { /* cancelado */ } }
    else { window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, '_blank') }
    setCompartido(true)
  }

  if (t.exito) {
    return (
      <div className={styles.caja}>
        <div className={`${styles.icono} ${styles.iconoOk}`}>✓</div>
        <h1>¡Transferencia exitosa!</h1>
        <p className="muted">El dinero ya va en camino {t.canal === 'transfiya' ? 'y llega de inmediato' : 'y llega el mismo día hábil'}.</p>
        <div className={styles.comprobante} id="comprobante" data-mejora="Comprobante descargable y compartible">
          <div><span>Valor enviado</span><b>{cop(t.valor)}</b></div>
          <div><span>Para</span><b>{t.destino}</b></div>
          <div><span>Desde</span><b>{t.origen}</b></div>
          <div><span>Canal</span><b>{canales[t.canal].nombre} · comisión {cop(t.comision)}</b></div>
          <div><span>4x1000</span><b>{cop(t.impuesto)}</b></div>
          <div><span>Total descontado</span><b>{cop(t.total)}</b></div>
          <div><span>Fecha</span><b>{t.fecha}</b></div>
          <div><span>Comprobante</span><b>N.º {t.comprobante}</b></div>
          <div><span>Saldo disponible</span><b>{cop(t.saldoFinal)}</b></div>
        </div>
        <div className={styles.botones}>
          <Button onClick={() => window.print()}>⬇ Descargar PDF</Button>
          <Button variante="borde" onClick={compartir}>{compartido ? '✓ Compartido' : 'Compartir por WhatsApp'}</Button>
          <Button variante="borde" to="/sucursal/transferir">Nueva transferencia</Button>
        </div>
        <button className={trfStyles.volver} onClick={() => navigate('/sucursal')}>Ir a mis productos</button>
      </div>
    )
  }

  return (
    <div className={styles.caja}>
      <div className={`${styles.icono} ${styles.iconoError}`}>!</div>
      <h1>No pudimos completar la transferencia</h1>
      <p className="muted">Hubo una falla temporal en la red interbancaria.</p>
      <div className={styles.intacto} data-mejora="Confirma si el dinero fue debitado">
        <b>✓ Tu dinero está intacto</b>
        <p>No se debitó ningún valor. Tu saldo sigue siendo <b>{cop(t.saldoFinal)}</b> y no se generó ningún cobro.</p>
      </div>
      <div className={styles.caso} data-mejora="Código de caso copiable">
        <div><span className="muted">Código de caso</span><code>{t.caso}</code></div>
        <button onClick={copiar}>{copiado ? '✓ Copiado' : 'Copiar'}</button>
      </div>
      <p className={styles.porQue}>Guardamos los datos de la operación: si reintentas no tendrás que escribirlos de nuevo. Si el problema sigue, un asesor verá tu caso con este código.</p>
      <div className={styles.botones}>
        <Button onClick={() => navigate('/sucursal/transferir', { state: { reintentar: t } })}>Reintentar</Button>
        <Button variante="oscuro" to="/ayuda#contacto">Hablar con soporte</Button>
        <Button variante="borde" to="/estado-canales">Ver estado del sistema</Button>
      </div>
    </div>
  )
}
