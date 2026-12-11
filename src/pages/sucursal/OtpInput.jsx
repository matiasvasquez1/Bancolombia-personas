import { useRef } from 'react'
import styles from './OtpInput.module.css'

// Clave Dinámica en 6 cajas de 1 dígito.
// Al escribir pasa a la siguiente, con Backspace vuelve a la anterior y acepta pegar el código completo.
export default function OtpInput({ valor, onChange, error, deshabilitado }) {
  const refs = useRef([])

  const cambiar = (i, v) => {
    const digito = v.replace(/\D/g, '').slice(-1)
    const nuevo = [...valor]; nuevo[i] = digito
    onChange(nuevo)
    if (digito && i < 5) refs.current[i + 1].focus()
  }

  const tecla = (i, e) => {
    if (e.key === 'Backspace' && !valor[i] && i > 0) refs.current[i - 1].focus()
  }

  const pegar = (e) => {
    const txt = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!txt) return
    e.preventDefault()
    onChange(txt.padEnd(6, ' ').split('').map((d) => d.trim()))
    refs.current[Math.min(txt.length, 5)].focus()
  }

  return (
    <div className={styles.otp} onPaste={pegar}>
      {valor.map((d, i) => (
        <input key={i} ref={(el) => (refs.current[i] = el)} value={d} inputMode="numeric" maxLength={1}
          className={error ? styles.error : ''} disabled={deshabilitado} aria-label={`Dígito ${i + 1} de la Clave Dinámica`}
          onChange={(e) => cambiar(i, e.target.value)} onKeyDown={(e) => tecla(i, e)} />
      ))}
    </div>
  )
}
