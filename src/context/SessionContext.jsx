import { createContext, useContext, useEffect, useState } from 'react'
import { cuentas as cuentasIniciales } from '../data/sucursal'

// Estado compartido de la Sucursal Virtual (PERSONA 3):
// usuario logueado, saldos de las cuentas y la última transferencia.
// Se guarda en sessionStorage para que no se pierda al recargar la página
// (se borra solo al cerrar la pestaña o al dar "Salir").
const SessionContext = createContext(null)

const leer = (clave, porDefecto) => {
  try { return JSON.parse(sessionStorage.getItem(clave)) ?? porDefecto } catch { return porDefecto }
}

export function SessionProvider({ children }) {
  const [usuario, setUsuario] = useState(() => leer('usuario', null))
  const [cuentas, setCuentas] = useState(() => leer('cuentas', cuentasIniciales))
  const [transferencia, setTransferencia] = useState(() => leer('transferencia', null))

  useEffect(() => {
    try {
      sessionStorage.setItem('usuario', JSON.stringify(usuario))
      sessionStorage.setItem('cuentas', JSON.stringify(cuentas))
      sessionStorage.setItem('transferencia', JSON.stringify(transferencia))
    } catch { /* si el navegador bloquea el almacenamiento, sigue funcionando en memoria */ }
  }, [usuario, cuentas, transferencia])

  const login = (datos) => setUsuario(datos)
  const logout = () => { setUsuario(null); setTransferencia(null); setCuentas(cuentasIniciales) }

  // Descuenta el total de una transferencia exitosa de la cuenta de origen
  const debitar = (cuentaId, total) =>
    setCuentas((cs) => cs.map((c) => (c.id === cuentaId ? { ...c, saldo: c.saldo - total } : c)))

  return (
    <SessionContext.Provider value={{ usuario, login, logout, cuentas, debitar, transferencia, setTransferencia }}>
      {children}
    </SessionContext.Provider>
  )
}

export const useSession = () => useContext(SessionContext)
