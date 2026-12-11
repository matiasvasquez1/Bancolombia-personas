// PERSONA 3 · Transferencia transparente (Mockup 3 → docs/mockups/transferencia.png) · RF-08, RF-09, RF-10, RF-11
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSession } from '../../context/SessionContext'
import { bancos, canales, contactos } from '../../data/sucursal'
import { cop, gmf, soloNumeros } from '../../utils/format'
import Button from '../../components/ui/Button'
import './Sucursal.css'

const esCelular = (t) => /^3\d{9}$/.test(t)

export default function Transferencia() {
  const { cuentas, debitar, setTransferencia } = useSession()
  const { state } = useLocation()
  const navigate = useNavigate()
  const previo = state?.reintentar   // si viene de "Reintentar", se llena con los mismos datos

  const [origenId, setOrigenId] = useState(previo?.origenId || cuentas[0].id)
  const [contactoId, setContactoId] = useState(previo?.contactoId ?? state?.contactoId ?? contactos[0].id)
  const [otra, setOtra] = useState(previo?.otra || { banco: 'Nequi', cuenta: '', titular: '' })
  const [monto, setMonto] = useState(previo ? String(previo.valor) : '')
  const [canal, setCanal] = useState(previo?.canal || 'transfiya')
  const [simularFalla, setSimularFalla] = useState(false)
  const [procesando, setProcesando] = useState(false)

  const origen = cuentas.find((c) => c.id === origenId)
  const contacto = contactos.find((c) => c.id === contactoId)          // null = "otra cuenta"
  const destino = contacto || { nombre: otra.titular, banco: otra.banco, cuenta: otra.cuenta, aceptaTransfiya: esCelular(otra.cuenta) }
  const destinoOk = contacto || (otra.titular.trim() && otra.cuenta.length >= 10)
  const permiteTransfiya = destino.aceptaTransfiya

  // Si el destino no recibe Transfiya, se cambia solo a ACH
  useEffect(() => { if (!permiteTransfiya && canal === 'transfiya') setCanal('ach') }, [permiteTransfiya, canal])

  // ----- Cálculos del resumen (se actualizan en vivo) -----
  const valor = soloNumeros(monto)
  const c = canales[canal]
  const comision = Math.round(c.comision * (1 + c.iva))
  const impuesto = gmf(valor + comision, origen.exentaGMF)
  const total = valor + comision + impuesto
  const saldoDespues = origen.saldo - total

  // ----- Validaciones antes de confirmar (RF-10) -----
  let error = ''
  if (valor > 0 && total > origen.saldo) error = `Saldo insuficiente. Tienes ${cop(origen.saldo)} disponibles en esta cuenta.`
  else if (canal === 'transfiya' && valor > c.tope) error = `Transfiya permite hasta ${cop(c.tope)} por día. Usa ACH o baja el monto.`
  const puedeConfirmar = destinoOk && valor >= 1000 && !error && !procesando

  const paso = !destinoOk ? 1 : valor < 1000 ? 2 : 3

  const confirmar = () => {
    setProcesando(true)
    setTimeout(() => {   // simula el tiempo de respuesta del banco
      const exito = !simularFalla
      if (exito) debitar(origenId, total)
      setTransferencia({
        exito, origenId, contactoId: contacto ? contacto.id : null, otra, canal, valor, comision, impuesto, total,
        origen: `${origen.tipo} ${origen.numero}`,
        destino: `${destino.nombre} · ${destino.banco} ${destino.cuenta.slice(0, 3)} *** ${destino.cuenta.slice(-4)}`,
        saldoFinal: exito ? saldoDespues : origen.saldo,
        comprobante: String(Math.floor(100000000 + Math.random() * 900000000)).replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3'),
        caso: `BC-2026-${Math.floor(100000 + Math.random() * 900000)}`,
        fecha: new Date().toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' }),
      })
      navigate('/sucursal/resultado')
    }, 1200)
  }

  return (
    <>
      <p className="muted">Transferencias y Pagos › Transferir a otros bancos</p>
      <h1 className="suc-h1">Transferencia transparente</h1>

      <div className="trf-grid">
        <div className="suc-panel">
          <div className="trf-pasos" data-mejora="Indicador de pasos">
            {['Destino', 'Monto y canal', 'Confirmar'].map((p, i) => (
              <div key={p} className={i + 1 < paso ? 'hecho' : i + 1 === paso ? 'actual' : ''}>{i + 1}. {p}{i + 1 < paso && ' ✓'}</div>
            ))}
          </div>

          <label className="trf-label">Cuenta de origen</label>
          <select className="trf-input" value={origenId} onChange={(e) => setOrigenId(e.target.value)}>
            {cuentas.map((c) => <option key={c.id} value={c.id}>{c.tipo} {c.numero} — disponible {cop(c.saldo)}</option>)}
          </select>

          <label className="trf-label">¿A quién le envías? <span className="muted">(contactos frecuentes en 1 clic)</span></label>
          <div className="trf-pills">
            {contactos.map((ct) => (
              <button key={ct.id} type="button" className={contactoId === ct.id ? 'activo' : ''} onClick={() => setContactoId(ct.id)}>
                {contactoId === ct.id && '✓ '}{ct.nombre}
              </button>
            ))}
            <button type="button" className={contacto ? '' : 'activo'} onClick={() => setContactoId(null)}>+ Otra cuenta</button>
          </div>

          {contacto ? (
            <div className="trf-dos">
              <div><label className="trf-label">Banco destino</label><div className="trf-input trf-fijo">{contacto.banco} <span className="trf-ok">✓ Verificado</span></div></div>
              <div><label className="trf-label">Número / celular</label><div className="trf-input trf-fijo">{contacto.cuenta.slice(0, 3)} *** {contacto.cuenta.slice(-4)}</div></div>
            </div>
          ) : (
            <div className="trf-tres">
              <div><label className="trf-label">Banco</label><select className="trf-input" value={otra.banco} onChange={(e) => setOtra({ ...otra, banco: e.target.value })}>{bancos.map((b) => <option key={b}>{b}</option>)}</select></div>
              <div><label className="trf-label">Cuenta o celular</label><input className="trf-input" value={otra.cuenta} inputMode="numeric" placeholder="10 a 16 dígitos" onChange={(e) => setOtra({ ...otra, cuenta: e.target.value.replace(/\D/g, '').slice(0, 16) })} /></div>
              <div><label className="trf-label">Titular</label><input className="trf-input" value={otra.titular} placeholder="Nombre completo" onChange={(e) => setOtra({ ...otra, titular: e.target.value })} /></div>
            </div>
          )}

          <label className="trf-label">Valor a enviar</label>
          <div className="trf-monto">
            <input value={monto ? cop(valor) : ''} placeholder="$0" inputMode="numeric" onChange={(e) => setMonto(String(soloNumeros(e.target.value)))} aria-label="Valor a enviar" />
            <small>Mínimo $1.000</small>
          </div>

          <label className="trf-label" data-mejora="Comparador Transfiya vs ACH">Elige cómo enviar <span className="muted">(costo y tiempo antes de confirmar)</span></label>
          <div className="trf-dos">
            {Object.entries(canales).map(([id, info]) => {
              const bloqueado = id === 'transfiya' && !permiteTransfiya
              return (
                <button key={id} type="button" disabled={bloqueado} onClick={() => setCanal(id)} className={`trf-canal ${canal === id ? 'activo' : ''}`}>
                  <span className="trf-canal__top"><b>{info.nombre}</b><i /></span>
                  <span className="trf-canal__precio">{info.comision ? `${cop(info.comision)} + IVA` : '$0'}</span>
                  <small>{bloqueado ? 'Este destino no recibe Transfiya (solo celulares con cuenta habilitada).' : `${info.tiempo}.${info.tope ? ` Hasta ${cop(info.tope)} al día.` : ''}`}</small>
                </button>
              )
            })}
          </div>
          {permiteTransfiya && canal === 'ach' && <p className="trf-tip">💡 Recomendado: Transfiya, porque este destino lo acepta y no tiene costo.</p>}

          <label className="trf-simular"><input type="checkbox" checked={simularFalla} onChange={(e) => setSimularFalla(e.target.checked)} /> Simular falla de la red (para mostrar el error controlado en la demo)</label>
        </div>

        <aside className="suc-panel trf-resumen" data-mejora="Resumen con comisión, 4x1000 y tiempo">
          <h3>Resumen antes de confirmar</h3>
          <div className="trf-linea"><span>Valor a enviar</span><b>{cop(valor)}</b></div>
          <div className="trf-linea"><span>Comisión ({c.nombre})</span><b className={comision ? '' : 'verde'}>{cop(comision)}</b></div>
          <div className="trf-linea"><span>4x1000 (GMF)</span><b>{origen.exentaGMF ? '$0 · cuenta exenta' : cop(impuesto)}</b></div>
          <div className="trf-linea"><span>Tiempo estimado</span><b className={canal === 'transfiya' ? 'verde' : ''}>{canal === 'transfiya' ? 'Inmediato' : 'Mismo día hábil'}</b></div>
          <div className="trf-total"><span>Total a descontar</span><span>{cop(total)}</span></div>
          <div className="trf-linea trf-linea--sin"><span>Saldo después</span><span className={saldoDespues < 0 ? 'rojo' : ''}>{cop(saldoDespues)}</span></div>
          {error && <div className="trf-error" role="alert" data-mejora="Validación de saldo antes de confirmar">{error}</div>}
          <div className="trf-nota">🔒 Si algo falla durante el envío, te diremos en pantalla si el dinero fue debitado o no, con un código de caso.</div>
          <Button tamano="full" disabled={!puedeConfirmar} onClick={confirmar}>{procesando ? 'Procesando…' : 'Confirmar transferencia'}</Button>
          <button className="trf-volver" onClick={() => navigate('/sucursal')}>Cancelar y volver</button>
        </aside>
      </div>
    </>
  )
}
