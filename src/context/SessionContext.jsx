// Memoria de la sesión: guarda usuario, saldos y última transferencia mientras la pestaña esté abierta.
import { createContext, useContext } from 'react'
import { cuentas as cuentasIniciales } from '../data/sucursal'
import useSessionStorage from '../hooks/useSessionStorage'

// Estado compartido de la Sucursal Virtual (PERSONA 3):
// usuario logueado, saldos de las cuentas y la última transferencia.
// Se guarda en sessionStorage para que no se pierda al recargar la página
// (se borra solo al cerrar la pestaña o al dar "Salir").
const SessionContext = createContext(null)

export function SessionProvider({ children }) {
  // Al abrir, recupera lo guardado para no perder la sesión si se recarga la página,
  // y cada vez que algo cambia lo vuelve a guardar (custom hook useSessionStorage)
  const [usuario, setUsuario] = useSessionStorage('usuario', null)
  const [cuentas, setCuentas] = useSessionStorage('cuentas', cuentasIniciales)
  const [transferencia, setTransferencia] = useSessionStorage('transferencia', null)

  // Iniciar sesión: guarda quién entró. Cerrar sesión: borra todo y deja los saldos como al inicio.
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

// Atajo para que cualquier pantalla consulte o cambie los datos de la sesión
export const useSession = () => useContext(SessionContext)
