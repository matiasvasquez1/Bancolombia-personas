// Lista de preguntas que se abren y se cierran al tocarlas.
import { useState } from 'react'
import styles from './Accordion.module.css'

// items: [{ pregunta, respuesta }]. Solo uno abierto a la vez.
export default function Accordion({ items, abiertoInicial = 0 }) {
  // Recuerda cuál pregunta está abierta (por defecto la primera)
  const [abierto, setAbierto] = useState(abiertoInicial)
  return (
    <div>
      {items.map((it, i) => {
        const esta = abierto === i
        return (
          <div key={it.pregunta} className={`${styles.accItem} ${esta ? styles.accItemAbierto : ''}`}>
            <button className={styles.accBtn} aria-expanded={esta} onClick={() => setAbierto(esta ? null : i)} /* si ya estaba abierta la cierra; si no, la abre */>
              {it.pregunta} <span className={styles.accIcono}>⌄</span>
            </button>
            {esta && <div className={styles.accPanel}>{it.respuesta}</div>}
          </div>
        )
      })}
    </div>
  )
}
