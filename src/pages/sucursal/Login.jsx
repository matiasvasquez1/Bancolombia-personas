// PERSONA 3 · Login unificado (Mockup 2 → docs/mockups/login.png) · RF-04, RF-05, RF-06, RF-07
// Prueba: usuario demo · clave 1234 · Clave Dinámica 123456
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSession } from '../../context/SessionContext'
import useCountdown from '../../hooks/useCountdown'
import { usuarioDemo } from '../../data/sucursal'
import Button from '../../components/ui/Button'
import AcademicBanner from '../../components/layout/AcademicBanner'
import Brand from '../../components/layout/Brand'
import OtpInput from './OtpInput'
import MejorasToggle from '../../components/layout/MejorasToggle'
import styles from './Login.module.css'

const VIGENCIA = 60        // segundos que dura la Clave Dinámica
const MAX_INTENTOS = 3
const BLOQUEO = 30         // segundos de bloqueo (en la vida real serían 30 minutos)

export default function Login() {
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const [verClave, setVerClave] = useState(false)
  const [otp, setOtp] = useState(Array(6).fill(''))
  const [intentos, setIntentos] = useState(0)
  const [error, setError] = useState('')
  const [ayuda, setAyuda] = useState(false)
  const { login } = useSession()
  const navigate = useNavigate()

  // Temporizador de la Clave Dinámica (RF-05) · custom hook useCountdown
  const { segundos, reiniciar: reiniciarVigencia, detener: detenerVigencia } = useCountdown(VIGENCIA, true)

  // Cuenta regresiva del bloqueo temporal (RF-07): al terminar, reinicia intentos y pide una clave nueva
  const { segundos: bloqueo, activo: bloqueado, reiniciar: iniciarBloqueo } =
    useCountdown(BLOQUEO, false, () => { setIntentos(0); setError(''); nuevaClave() })

  const nuevaClave = () => { setOtp(Array(6).fill('')); reiniciarVigencia() }
  const codigo = otp.join('')
  const vencida = segundos === 0
  const listo = usuario && clave && codigo.length === 6 && !vencida && !bloqueado

  const enviar = (e) => {
    e.preventDefault()
    if (!listo) return
    const ok = usuario.trim().toLowerCase() === usuarioDemo.usuario && clave === usuarioDemo.clave && codigo === usuarioDemo.claveDinamica
    if (ok) {
      login({ nombre: usuarioDemo.nombre, iniciales: usuarioDemo.iniciales })
      navigate('/sucursal')
      return
    }
    const n = intentos + 1
    setIntentos(n)
    setOtp(Array(6).fill(''))
    if (n >= MAX_INTENTOS) { iniciarBloqueo(); detenerVigencia(); setError('') }
    else setError(`Datos incorrectos. ${MAX_INTENTOS - n === 1 ? 'Te queda 1 intento' : `Te quedan ${MAX_INTENTOS - n} intentos`} antes del bloqueo temporal.`)
  }

  const pct = (segundos / VIGENCIA) * 100
  const urgente = segundos <= 10

  return (
    <div className={styles.pagina}>
      <AcademicBanner />
      <svg className={styles.deco} viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" strokeLinecap="round">
          <path d="M-20 260 C120 160 260 140 400 260" stroke="#FF7F41" strokeWidth="26" />
          <path d="M160 120 C260 110 330 150 420 220" stroke="#FDDA24" strokeWidth="18" />
          <path d="M1000 520 C1120 420 1200 300 1300 110" stroke="#FF7F41" strokeWidth="26" />
          <path d="M1170 260 L1310 20" stroke="#FDDA24" strokeWidth="30" />
        </g>
      </svg>

      <main className={styles.main}>
        <Brand />
        <h1>Sucursal Virtual Personas</h1>

        <form className={styles.card} onSubmit={enviar}>
          <h2>¡Hola!</h2>
          <p className={`muted ${styles.sub}`}>Ingresa tus datos para gestionar tus productos y hacer transacciones.</p>

          {bloqueado ? (
            <div className={styles.bloqueo} role="alert">
              <b>🔒 Tu acceso está bloqueado temporalmente</b>
              <p>Superaste los {MAX_INTENTOS} intentos. Podrás intentar de nuevo en <b>{bloqueo} s</b>, o desbloquearlo ya desde la app: Perfil › Seguridad.</p>
            </div>
          ) : (
            <>
              <label className={styles.label} htmlFor="usuario">Usuario</label>
              <div className={styles.campo}><span>👤</span><input id="usuario" value={usuario} onChange={(e) => setUsuario(e.target.value)} placeholder="Escribe tu usuario" autoComplete="off" /></div>
              <a className={styles.link} href="#">¿Olvidaste tu usuario?</a>

              <label className={styles.label} htmlFor="clave">Clave del cajero</label>
              <div className={styles.campo}><span>🔒</span>
                <input id="clave" type={verClave ? 'text' : 'password'} value={clave} maxLength={4} inputMode="numeric"
                  onChange={(e) => setClave(e.target.value.replace(/\D/g, ''))} placeholder="4 dígitos" />
                <button type="button" className={styles.ver} data-mejora="Mostrar clave" onClick={() => setVerClave(!verClave)}>{verClave ? 'Ocultar' : 'Mostrar'}</button>
              </div>
              <a className={styles.link} href="#">¿Olvidaste o bloqueaste tu clave?</a>

              <div data-mejora="Login en una sola vista (sin cambiar de pantalla)"><label className={styles.label}>Clave Dinámica (app Mi Bancolombia)</label>
              <OtpInput valor={otp} onChange={setOtp} error={!!error || vencida} deshabilitado={vencida} /></div>
              {vencida ? (
                <div className={styles.error} role="alert"><b>Código vencido.</b> Genera uno nuevo en la app. <button type="button" onClick={nuevaClave}>Ya tengo una nueva clave</button></div>
              ) : (
                <div data-mejora="Custom hook useCountdown">
                  <div className={`${styles.barra} ${urgente ? styles.urgente : ''}`} data-mejora="Temporizador de la Clave Dinámica">
                    <div><i style={{ width: `${pct}%` }} /></div>
                    {urgente ? `¡Apúrate! ${segundos} s` : `Vigente: ${segundos} s`}
                  </div>
                </div>
              )}
              {error && !vencida && <div className={styles.error} role="alert" data-mejora="Aviso de intentos restantes">{error}</div>}

              <button type="button" className={`${styles.link} ${styles.linkBtn}`} onClick={() => setAyuda(!ayuda)}>¿No te llega la clave? Ayuda en 1 clic</button>
              {ayuda && <div className={styles.ayuda}>Abre la app Mi Bancolombia › <b>Clave Dinámica</b>. Si no tienes la app, inscríbela en un cajero con tu tarjeta débito.</div>}

              <Button tamano="full" disabled={!listo}>Iniciar sesión</Button>
              <p className={styles.crear}><a className={styles.link} href="#">Crear usuario</a></p>
            </>
          )}
        </form>

        <p className={styles.demo}>Datos de prueba: usuario <b>demo</b> · clave <b>1234</b> · Clave Dinámica <b>123456</b></p>
      </main>

      <footer className={styles.pie}>
        <Link to="/" className="link">← Volver al inicio</Link>
        <nav><Link to="/ayuda">¿Problemas para conectarte?</Link> · <Link to="/ayuda#seguridad">Aprende sobre seguridad</Link> · <a href="#">Política de privacidad</a></nav>
      </footer>
      <MejorasToggle />
    </div>
  )
}
