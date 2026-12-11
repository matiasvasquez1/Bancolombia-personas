// Parte de abajo de todas las páginas: enlaces y datos de contacto.
import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

// Las tres columnas de enlaces del pie. Los que empiezan con "#" aún no llevan a ninguna página.
const columnas = [
  { titulo: 'Te puede interesar', links: [['Accesibilidad', '#'], ['Acerca de nosotros', '#'], ['Centro de ayuda', '/ayuda'], ['Estado de canales ●', '/estado-canales'], ['Puntos de atención', '/ayuda']] },
  { titulo: 'Legales', links: [['Gobierno corporativo', '#'], ['SARLAFT', '#'], ['Protección de datos', '#'], ['Términos y condiciones', '#'], ['Tarifas', '/tramites?q=tarifas']] },
  { titulo: 'Enlaces para ti', links: [['Transparencia y acceso a la información', '#'], ['Atención al Consumidor Financiero', '#'], ['Defensor del Consumidor Financiero', '#']] },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div>
            <p>Productos y servicios de Banca, Fiducia, Banca de Inversión y Financiamiento, además del portafolio de las entidades del exterior en Panamá y Puerto Rico.</p>
            {/* Iconos de redes sociales */}
            <div className={styles.footerRedes}>{['f', 'ig', 'in', 'wa', 'X', 'yt'].map((r) => <a key={r} href="#" aria-label={r}>{r}</a>)}</div>
          </div>
          {columnas.map((c) => (
            <div key={c.titulo}>
              <h4>{c.titulo}</h4>
              <ul>{c.links.map(([t, r]) => <li key={t}>{r.startsWith('/') ? <Link to={r}>{t}</Link> : <a href={r}>{t}</a>}</li>)}</ul>
            </div>
          ))}
        </div>
        {/* Línea final con aviso legal y año */}
        <div className={styles.footerBase}><span>VIGILADO Superintendencia Financiera · Línea gratuita nacional · Línea ética</span><span>© 2026 · Proyecto académico</span></div>
      </div>
    </footer>
  )
}
