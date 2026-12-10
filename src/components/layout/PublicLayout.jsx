// Marco de las páginas públicas: arriba el encabezado, abajo el pie y en medio el contenido.
import { Outlet } from 'react-router-dom'
import AcademicBanner from './AcademicBanner'
import Header from './Header'
import Footer from './Footer'
import HelpButton from './HelpButton'
import MejorasToggle from './MejorasToggle'

// Layout de las páginas públicas: Home, Trámites, Ayuda, Estado de canales.
export default function PublicLayout() {
  return (
    <>
      <AcademicBanner />
      <Header />
      {/* Aquí cambia el contenido según la página visitada */}
      <main><Outlet /></main>
      <Footer />
      {/* Botón de ayuda y botón de "Ver mejoras" siempre visibles */}
      <HelpButton />
      <MejorasToggle />
    </>
  )
}
