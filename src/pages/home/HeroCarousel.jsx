// Banner principal de arriba que cambia de mensaje solo o con las flechas.
import { useEffect, useState } from 'react'
import Button from '../../components/ui/Button'
import { slides } from '../../data/home'
import styles from './HeroCarousel.module.css'

// Carrusel del hero: cambia solo cada 6 s, se pausa con el mouse encima,
// y tiene flechas y puntos para navegar.
export default function HeroCarousel() {
  const [actual, setActual] = useState(0)
  const [pausado, setPausado] = useState(false)
  const total = slides.length

  // Ir a un mensaje; si se pasa del último vuelve al primero (y al revés)
  const ir = (i) => setActual((i + total) % total)

  // Cambia de mensaje cada 6 segundos, salvo que el mouse esté encima
  useEffect(() => {
    if (pausado) return
    const id = setInterval(() => setActual((a) => (a + 1) % total), 6000)
    return () => clearInterval(id) // limpiar el intervalo al cambiar o desmontar
  }, [pausado, total])

  const s = slides[actual]

  return (
    <section className={styles.hero} onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)} aria-roledescription="carrusel">
      <button className={`${styles.heroFlecha} ${styles.heroFlechaIzq}`} onClick={() => ir(actual - 1)} aria-label="Anterior">←</button>
      <div className={`container ${styles.heroGrid}`}>
        <div key={s.id} className={`${styles.heroTexto} ${styles.anim}`}>
          <small>{s.etiqueta}</small>
          <h1>{s.titulo}</h1>
          <p>{s.texto}</p>
          <Button to={s.ruta}>{s.boton}</Button>
          <div className={styles.heroPuntos} data-mejora="Pausa con el mouse + indicadores">
            {slides.map((sl, i) => (
              <button key={sl.id} className={i === actual ? styles.activo : ''} onClick={() => ir(i)} aria-label={`Ir al slide ${i + 1}`} />
            ))}
          </div>
        </div>
        {/* Dibujo de la derecha: cambia de color y texto con cada mensaje */}
        <div key={`v${s.id}`} className={`${styles.visual} ${styles.anim}`} style={{ background: s.fondo }}>
          <div className={`${styles.visualCapa} ${styles.visualCapa1}`} />
          <div className={`${styles.visualCapa} ${styles.visualCapa2}`} />
          <div className={styles.visualTarjeta}>{s.visual}</div>
          <div className={styles.visualBadge}><span>{s.icono}</span>{s.badge}<em>¡Nuevo!</em></div>
        </div>
      </div>
      <button className={`${styles.heroFlecha} ${styles.heroFlechaDer}`} onClick={() => ir(actual + 1)} aria-label="Siguiente">→</button>
    </section>
  )
}
