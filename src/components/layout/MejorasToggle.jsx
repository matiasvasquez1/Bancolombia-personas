// Botón para la presentación: resalta en pantalla lo que se mejoró.
import { useEffect, useState } from 'react'
import styles from './MejorasToggle.module.css'

// Botón para la sustentación: resalta en pantalla cada mejora respecto a la página original.
// Para marcar algo como mejora, agréguenle el atributo data-mejora="Texto corto" a cualquier elemento.
export default function MejorasToggle() {
  const [activo, setActivo] = useState(false)
  useEffect(() => {
    document.body.classList.toggle('ver-mejoras', activo)
    return () => document.body.classList.remove('ver-mejoras')
  }, [activo])
  return (
    <button className={`${styles.mejorasBtn} ${activo ? styles.activo : ''}`} onClick={() => setActivo(!activo)} aria-pressed={activo}>
      ✨ {activo ? 'Ocultar mejoras' : 'Ver mejoras'}
    </button>
  )
}
