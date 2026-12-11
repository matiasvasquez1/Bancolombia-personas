// Custom hook: como useState, pero el valor queda guardado en sessionStorage (sobrevive a recargar la página).
import { useEffect, useState } from 'react'

// useSessionStorage(clave, porDefecto)
// Qué hace: al abrir, recupera el valor guardado en el navegador con esa clave;
//   cada vez que el valor cambia, lo vuelve a guardar. Si el navegador bloquea
//   el almacenamiento, sigue funcionando solo en memoria (por eso los try/catch).
// Qué recibe:
//   - clave: nombre con el que se guarda en sessionStorage (ej. 'usuario').
//   - porDefecto: valor a usar si no hay nada guardado o si falla la lectura.
// Qué devuelve: [valor, setValor], igual que useState.
export default function useSessionStorage(clave, porDefecto) {
  // Lee el dato guardado una sola vez, al montar; si no hay o falla, usa el valor por defecto
  const [valor, setValor] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(clave)) ?? porDefecto } catch { return porDefecto }
  })

  // Cada vez que el valor cambia, lo guarda
  useEffect(() => {
    try { sessionStorage.setItem(clave, JSON.stringify(valor)) } catch { /* si el navegador bloquea el almacenamiento, sigue funcionando en memoria */ }
  }, [clave, valor])

  return [valor, setValor]
}
