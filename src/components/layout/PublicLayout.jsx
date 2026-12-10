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
      <main><Outlet /></main>
      <Footer />
      <HelpButton />
      <MejorasToggle />
    </>
  )
}
