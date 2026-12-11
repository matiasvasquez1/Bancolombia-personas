// Funciones para buscar trámites por texto.
// Los datos ya no viven aquí: se piden con fetch a public/data/tramites.json (hook useFetch).
// Los usa el buscador del header (RF-02) y la página de Trámites.

// Búsqueda: ignora tildes y mayúsculas, y mira tanto el título como la descripción.
// Si no se escribe nada, no devuelve resultados.
// Búsqueda sin tildes ni mayúsculas: "certi" encuentra "Certificado bancario" y "Certificado tributario"
export const normalizar = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
export const coincide = (t, q) => normalizar(`${t.titulo} ${t.descripcion}`).includes(normalizar(q.trim()))

// lista: los trámites donde buscar (los que llegaron del fetch)
export const buscarTramites = (q, lista = []) => {
  if (!q.trim()) return []
  return lista.filter((t) => coincide(t, q))
}
