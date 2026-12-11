import { Route, Routes } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import SucursalLayout from './components/layout/SucursalLayout'
import Home from './pages/home/Home'
import NotFound from './pages/NotFound'
import Tramites from './pages/tramites/Tramites'
import Ayuda from './pages/tramites/Ayuda'
import EstadoCanales from './pages/tramites/EstadoCanales'
import Login from './pages/sucursal/Login'
import Inicio from './pages/sucursal/Inicio'
import Transferencia from './pages/sucursal/Transferencia'
import Resultado from './pages/sucursal/Resultado'

export default function App() {
  return (
    <Routes>
      {/* Páginas públicas (header + footer) */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />                       {/* Persona 1 */}
        <Route path="/tramites" element={<Tramites />} />           {/* Persona 2 */}
        <Route path="/ayuda" element={<Ayuda />} />                 {/* Persona 2 */}
        <Route path="/estado-canales" element={<EstadoCanales />} />{/* Persona 2 */}
        <Route path="*" element={<NotFound />} />                   {/* Persona 1 */}
      </Route>

      {/* Sucursal Virtual (Persona 3) */}
      <Route path="/sucursal/login" element={<Login />} />
      <Route path="/sucursal" element={<SucursalLayout />}>
        <Route index element={<Inicio />} />
        <Route path="transferir" element={<Transferencia />} />
        <Route path="resultado" element={<Resultado />} />
      </Route>
    </Routes>
  )
}
