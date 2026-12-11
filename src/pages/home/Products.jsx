// Tarjetas con los productos del banco.
import Button from '../../components/ui/Button'
import { productos } from '../../data/home'
import styles from './Products.module.css'

export default function Products() {
  return (
    <section id="productos" className="container section">
      <h2 className="section-title">Conoce más de nuestros productos</h2>
      <div className={styles.productos} data-mejora="Tarjetas de igual altura y botones coherentes">
        {/* Una tarjeta por producto, todas con el mismo tamaño */}
        {productos.map((p) => (
          <article key={p.titulo} className={styles.productosCard}>
            <div className={styles.productosIl} style={{ background: p.fondo }}>{p.icono}</div>
            <small>{p.etiqueta}</small>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
            <Button variante="borde" tamano="sm">Saber más →</Button>
          </article>
        ))}
      </div>
    </section>
  )
}
