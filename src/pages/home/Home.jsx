// Pantalla de inicio: junta en orden todas sus secciones.
// PERSONA 1 · Home / Portal principal (Mockup 1 → docs/mockups/home.png)
// RF-01 menú de 5 categorías (Header), RF-02 buscador (Header), RF-03 accesos rápidos
import HeroCarousel from './HeroCarousel'
import QuickAccess from './QuickAccess'
import Recommendations from './Recommendations'
import FaqTabot from './FaqTabot'
import Products from './Products'
import Interest from './Interest'
import Contact from './Contact'
import './Home.css'

export default function Home() {
  return (
    <>
      {/* Orden de la página: banner, accesos rápidos, recomendaciones, preguntas, productos, novedades y contacto */}
      <HeroCarousel />
      <QuickAccess />
      <Recommendations />
      <FaqTabot />
      <Products />
      <Interest />
      <Contact />
    </>
  )
}
