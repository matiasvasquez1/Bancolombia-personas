// PERSONA 3 · Login unificado (Mockup 2 → docs/mockups/login.png) · RF-04, RF-05, RF-06, RF-07
// Prueba: usuario demo · clave 1234 · Clave Dinámica 123456
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSession } from '../../context/SessionContext'
import { usuarioDemo } from '../../data/sucursal'
import Button from '../../components/ui/Button'
import AcademicBanner from '../../components/layout/AcademicBanner'
import Brand from '../../components/layout/Brand'
import OtpInput from './OtpInput'
import MejorasToggle from '../../components/layout/MejorasToggle'
import './Sucursal.css'

const VIGENCIA = 60        // segundos que dura la Clave Dinámica
const MAX_INTENTOS = 3
const BLOQUEO = 30         // segundos de bloqueo (en la vida real serían 30 minutos)

export default function Login() {
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const [verClave, setVerClave] = useState(false)
  const [otp, setOtp] = useState(Array(6).fill(''))
  const [segundos, setSegundos] = useState(VIGENCIA)
  const [intentos, setIntentos] = useState(0)
  const [bloqueo, setBloqueo] = useState(0)
  const [error, setError] = useState('')
  const [ayuda, setAyuda] = useState(false)
  const { login } = useSession()
  const navigate = useNavigate()

  // Temporizador de la Clave Dinámica (RF-05)
  useEffect(() => {
    if (segundos <= 0 || bloqueo > 0) return
    const id = setTimeout(() => setSegundos((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [segundos, bloqueo])

  // Cuenta regresiva del bloqueo temporal (RF-07)
  useEffect(() => {
    if (bloqueo <= 0) return
    const id = setTimeout(() => {
      setBloqueo((b) => b - 1)
      if (bloqueo === 1) { setIntentos(0); setError(''); nuevaClave() }
    }, 1000)
    return () => clearTimeout(id)
  }, [bloqueo])

  const nuevaClave = () => { setOtp(Array(6).fill('')); setSegundos(VIGENCIA) }
  const codigo = otp.join('')
  const vencida = segundos === 0
  const listo = usuario && clave && codigo.length === 6 && !vencida && !bloqueo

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
    if (n >= MAX_INTENTOS) { setBloqueo(BLOQUEO); setError('') }
    else setError(`Datos incorrectos. ${MAX_INTENTOS - n === 1 ? 'Te queda 1 intento' : `Te quedan ${MAX_INTENTOS - n} intentos`} antes del bloqueo temporal.`)
  }

  const pct = (segundos / VIGENCIA) * 100
  const urgente = segundos <= 10

  return (
    <div className="login-pagina">
      <AcademicBanner />
      <svg className="login-deco" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" strokeLinecap="round">
          <path d="M-20 260 C120 160 260 140 400 260" stroke="#FF7F41" strokeWidth="26" />
          <path d="M160 120 C260 110 330 150 420 220" stroke="#FDDA24" strokeWidth="18" />
          <path d="M1000 520 C1120 420 1200 300 1300 110" stroke="#FF7F41" strokeWidth="26" />
          <path d="M1170 260 L1310 20" stroke="#FDDA24" strokeWidth="30" />
        </g>
      </svg>

      <main className="login-main">
        <Brand />
        <h1>Sucursal Virtual Personas</h1>

        <form className="login-card" onSubmit={enviar}>
          <h2>¡Hola!</h2>
          <p className="muted login-sub">Ingresa tus datos para gestionar tus productos y hacer transacciones.</p>

          {bloqueo > 0 ? (
            <div className="login-bloqueo" role="alert">
              <b>🔒 Tu acceso está bloqueado temporalmente</b>
              <p>Superaste los {MAX_INTENTOS} intentos. Podrás intentar de nuevo en <b>{bloqueo} s</b>, o desbloquearlo ya desde la app: Perfil › Seguridad.</p>
            </div>
          ) : (
            <>
              <label className="login-label" htmlFor="usuario">Usuario</label>
              <div className="login-campo"><span>👤</span><input id="usuario" value={usuario} onChange={(e) => setUsuario(e.target.value)} placeholder="Escribe tu usuario" autoComplete="off" /></div>
              <a className="login-link" href="#">¿Olvidaste tu usuario?</a>

              <label className="login-label" htmlFor="clave">Clave del cajero</label>
              <div className="login-campo"><span>🔒</span>
                <input id="clave" type={verClave ? 'text' : 'password'} value={clave} maxLength={4} inputMode="numeric"
                  onChange={(e) => setClave(e.target.value.replace(/\D/g, ''))} placeholder="4 dígitos" />
                <button type="button" className="login-ver" data-mejora="Mostrar clave" onClick={() => setVerClave(!verClave)}>{verClave ? 'Ocultar' : 'Mostrar'}</button>
              </div>
              <a className="login-link" href="#">¿Olvidaste o bloqueaste tu clave?</a>

              <div data-mejora="Login en una sola vista (sin cambiar de pantalla)"><label className="login-label">Clave Dinámica (app Mi Bancolombia)</label>
              <OtpInput valor={otp} onChange={setOtp} error={!!error || vencida} deshabilitado={vencida} /></div>
              {vencida ? (
                <div className="login-error" role="alert"><b>Código vencido.</b> Genera uno nuevo en la app. <button type="button" onClick={nuevaClave}>Ya tengo una nueva clave</button></div>
              ) : (
                <div className={`login-barra ${urgente ? 'urgente' : ''}`} data-mejora="Temporizador de la Clave Dinámica">
                  <div><i style={{ width: `${pct}%` }} /></div>
                  {urgente ? `¡Apúrate! ${segundos} s` : `Vigente: ${segundos} s`}
                </div>
              )}
              {error && !vencida && <div className="login-error" role="alert" data-mejora="Aviso de intentos restantes">{error}</div>}

              <button type="button" className="login-link login-link--btn" onClick={() => setAyuda(!ayuda)}>¿No te llega la clave? Ayuda en 1 clic</button>
              {ayuda && <div className="login-ayuda">Abre la app Mi Bancolombia › <b>Clave Dinámica</b>. Si no tienes la app, inscríbela en un cajero con tu tarjeta débito.</div>}

              <Button tamano="full" disabled={!listo}>Iniciar sesión</Button>
              <p className="login-crear"><a className="login-link" href="#">Crear usuario</a></p>
            </>
          )}
        </form>

        <p className="login-demo">Datos de prueba: usuario <b>demo</b> · clave <b>1234</b> · Clave Dinámica <b>123456</b></p>
      </main>

      <footer className="login-pie">
        <Link to="/" className="link">← Volver al inicio</Link>
        <nav><Link to="/ayuda">¿Problemas para conectarte?</Link> · <Link to="/ayuda#seguridad">Aprende sobre seguridad</Link> · <a href="#">Política de privacidad</a></nav>
      </footer>
      <MejorasToggle />
    </div>
  )
}
