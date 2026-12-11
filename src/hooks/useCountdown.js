// Custom hook: cuenta regresiva de segundos (se usa en el Login para la Clave Dinámica y el bloqueo).
import { useEffect, useRef, useState } from 'react'

// useCountdown(inicial, arrancaActivo, alTerminar)
// Qué hace: baja un número de segundos de 1 en 1 cada segundo mientras esté activo.
//   Cuando llega a 0 se detiene solo y avisa llamando a alTerminar.
// Qué recibe:
//   - inicial: segundos con los que empieza (y a los que vuelve al reiniciar).
//   - arrancaActivo: true si debe empezar a contar apenas se muestra la pantalla.
//   - alTerminar (opcional): función que se ejecuta cuando la cuenta llega a 0.
// Qué devuelve: { segundos, activo, iniciar, reiniciar, detener }
//   - segundos: lo que falta.
//   - activo: true mientras está contando.
//   - iniciar(): sigue contando desde donde va (si ya llegó a 0, empieza desde el inicial).
//   - reiniciar(): vuelve al valor inicial y empieza a contar.
//   - detener(): pausa la cuenta sin cambiar los segundos.
export default function useCountdown(inicial, arrancaActivo = false, alTerminar) {
  const [segundos, setSegundos] = useState(inicial)
  const [activo, setActivo] = useState(arrancaActivo)

  // Guarda siempre la versión más reciente de alTerminar, para no reiniciar el temporizador si cambia
  const alTerminarRef = useRef(alTerminar)
  alTerminarRef.current = alTerminar

  // Cada segundo descuenta 1; el return limpia el temporizador al cambiar o al desmontar la pantalla
  useEffect(() => {
    if (!activo || segundos <= 0) return
    const id = setTimeout(() => {
      setSegundos((s) => s - 1)
      if (segundos === 1) { setActivo(false); alTerminarRef.current?.() }
    }, 1000)
    return () => clearTimeout(id)
  }, [segundos, activo])

  const iniciar = () => { setSegundos((s) => (s <= 0 ? inicial : s)); setActivo(true) }
  const reiniciar = () => { setSegundos(inicial); setActivo(true) }
  const detener = () => setActivo(false)

  return { segundos, activo, iniciar, reiniciar, detener }
}
