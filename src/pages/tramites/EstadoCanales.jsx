// PERSONA 2 · Estado de canales en vivo (lo enlazan el chip verde del header y la pantalla de error)
import { useState } from 'react'
import Button from '../../components/ui/Button'
import styles from './EstadoCanales.module.css'
import ayudaStyles from './Ayuda.module.css'

const estados = {
  ok: { texto: 'Operando con normalidad', clase: styles.txtOk },
  lento: { texto: 'Funcionando con lentitud', clase: styles.txtLento },
  caido: { texto: 'Fuera de servicio', clase: styles.txtCaido },
}

const canalesIniciales = [
  { canal: 'Sucursal Virtual Personas', icono: '💻', estado: 'ok' },
  { canal: 'App Mi Bancolombia', icono: '📱', estado: 'ok' },
  { canal: 'Transfiya', icono: '⚡', estado: 'ok' },
  { canal: 'Transferencias ACH', icono: '🏦', estado: 'lento' },
  { canal: 'Pagos PSE', icono: '💳', estado: 'ok' },
  { canal: 'Cajeros automáticos', icono: '🏧', estado: 'ok' },
]

const incidentes = [
  { fecha: '9 dic.', texto: 'ACH con demoras de hasta 2 horas por mantenimiento interbancario.', estado: 'En revisión' },
  { fecha: '6 dic.', texto: 'App Mi Bancolombia sin acceso durante 20 minutos.', estado: 'Resuelto' },
  { fecha: '3 dic.', texto: 'Pagos PSE intermitentes en la noche.', estado: 'Resuelto' },
]

export default function EstadoCanales() {
  const [canales, setCanales] = useState(canalesIniciales)
  const [hora, setHora] = useState(new Date())
  const [cargando, setCargando] = useState(false)

  // Simula consultar el estado otra vez: 1 s de carga y la hora se actualiza
  const actualizar = () => {
    setCargando(true)
    setTimeout(() => { setCanales([...canalesIniciales]); setHora(new Date()); setCargando(false) }, 1000)
  }

  const conProblemas = canales.filter((c) => c.estado !== 'ok').length

  return (
    <div className="container section" data-mejora="Página nueva: estado de canales">
      <h1 className={ayudaStyles.titulo}>Estado de canales</h1>
      <div className={`${styles.resumen} ${conProblemas ? styles.lento : styles.ok}`}>
        <b>{conProblemas ? `${conProblemas} canal con novedades` : 'Todos los canales operan con normalidad'}</b>
        <span>Última actualización: {hora.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}</span>
        <Button variante="borde" tamano="sm" onClick={actualizar} disabled={cargando}>{cargando ? 'Actualizando…' : '↻ Actualizar'}</Button>
      </div>
      <div className={styles.grid}>
        {canales.map((c) => (
          <div key={c.canal} className={styles.card}>
            <span className={styles.cardIcono}>{c.icono}</span>
            <div><b>{c.canal}</b><small className={`${styles.txt} ${estados[c.estado].clase}`}>● {estados[c.estado].texto}</small></div>
          </div>
        ))}
      </div>
      <h2 className="section-title" style={{ marginTop: 48 }}>Incidentes recientes</h2>
      <ul className={styles.inc}>
        {incidentes.map((i) => <li key={i.fecha}><span>{i.fecha}</span><p>{i.texto}</p><em className={i.estado === 'Resuelto' ? styles.ok : styles.lento}>{i.estado}</em></li>)}
      </ul>
    </div>
  )
}
