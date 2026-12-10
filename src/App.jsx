// Mapa del sitio: dice qué pantalla se muestra según la dirección que se visite.
import { Route, Routes } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import Home from './pages/home/Home'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      {/* Páginas públicas (header + footer) */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />                       {/* Persona 1 */}
        <Route path="*" element={<NotFound />} />                   {/* Persona 1 */}
      </Route>
    </Routes>
  )
}
