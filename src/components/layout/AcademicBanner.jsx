import styles from './AcademicBanner.module.css'
// Franja que avisa que es un proyecto de clase y no el sitio oficial.
export default function AcademicBanner() {
  return <div className={styles.demoBar}>Proyecto académico · Desarrollo Frontend, Universidad de Caldas · No es un sitio oficial · Datos simulados</div>
}
