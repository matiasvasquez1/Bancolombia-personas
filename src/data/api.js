// Direcciones de los datos que se piden con fetch (archivos JSON en public/data).
// BASE_URL respeta la ruta base de Vite si el sitio se publica en una subcarpeta.
const base = import.meta.env.BASE_URL

export const API_TRAMITES = `${base}data/tramites.json`   // { categorias, personas, empresas }
export const API_PREGUNTAS = `${base}data/preguntas.json` // [{ categoria, pregunta, respuesta }]
