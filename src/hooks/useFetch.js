// Custom hook: pide datos a una URL con fetch, como si vinieran de una API.
import { useCallback, useEffect, useState } from 'react'

// useFetch(url)
// Qué hace: al montar (o si cambia la URL) pide el JSON y sigue este flujo:
//   1. cargando = true mientras espera la respuesta.
//   2. Si la respuesta llega bien (response.ok), guarda el JSON en datos.
//   3. Si falla (sin red, error 404/500 o JSON inválido), guarda el mensaje en error.
//   Si el componente se desmonta antes de que llegue, cancela la petición con AbortController
//   para no actualizar el estado de una pantalla que ya no existe.
// Qué recibe:
//   - url: dirección del recurso (ej. '/data/tramites.json').
// Qué devuelve: { datos, cargando, error, reintentar }
//   - datos: el JSON recibido (null mientras no haya llegado).
//   - cargando: true mientras la petición está en curso.
//   - error: texto del error, o null si todo salió bien.
//   - reintentar(): vuelve a hacer la petición (para el botón "Reintentar").
export default function useFetch(url) {
  const [datos, setDatos] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [intento, setIntento] = useState(0) // al cambiar, el efecto vuelve a pedir los datos

  useEffect(() => {
    const control = new AbortController()
    setCargando(true)
    setError(null)

    fetch(url, { signal: control.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Error ${res.status} al cargar los datos`)
        return res.json()
      })
      .then((json) => { setDatos(json); setCargando(false) })
      .catch((err) => {
        if (err.name === 'AbortError') return // se canceló al desmontar: no se toca el estado
        setError(err.message || 'No se pudieron cargar los datos')
        setCargando(false)
      })

    // Limpieza: si el componente se desmonta o cambia la URL, cancela la petición en curso
    return () => control.abort()
  }, [url, intento])

  const reintentar = useCallback(() => setIntento((n) => n + 1), [])

  return { datos, cargando, error, reintentar }
}
