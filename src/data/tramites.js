// Lista de trámites de ejemplo y la función que los busca por texto.
// Datos simulados. Los usa el buscador del header (RF-02) y la página de Trámites.
export const categoriasTramites = [
  { id: 'documentos', nombre: 'Solicitud de documentos', icono: '📄' },
  { id: 'productos', nombre: 'Productos y servicios', icono: '💲' },
  { id: 'datos', nombre: 'Actualización de datos', icono: '👤' },
]

// Trámites del segmento Empresas (para el toggle Personas | Empresas)
export const tramitesEmpresas = [
  { id: 'emp-cert', categoria: 'documentos', titulo: 'Certificado de cuenta empresarial', descripcion: 'Comprobante de las cuentas de tu empresa para proveedores o licitaciones.', icono: '🏢', tiempo: 'Inmediato', costo: 'Gratis', masUsado: true },
  { id: 'emp-ret', categoria: 'documentos', titulo: 'Certificado de retenciones', descripcion: 'Retenciones en la fuente aplicadas a tu empresa durante el año.', icono: '🧮', tiempo: 'Inmediato', costo: 'Gratis' },
  { id: 'emp-nomina', categoria: 'productos', titulo: 'Inscribir pago de nómina', descripcion: 'Configura el pago masivo de nómina a tus empleados.', icono: '👥', tiempo: '2 días hábiles', costo: 'Según convenio' },
  { id: 'emp-rep', categoria: 'datos', titulo: 'Actualizar representante legal', descripcion: 'Registra cambios en la representación legal de la empresa.', icono: '📝', tiempo: '3 días hábiles', costo: 'Gratis' },
]

export const tramites = [
  { id: 'cert-bancario', categoria: 'documentos', titulo: 'Certificado bancario', descripcion: 'Descarga los comprobantes de los productos que tienes actualmente.', icono: '📄', tiempo: 'Inmediato', costo: 'Gratis', masUsado: true },
  { id: 'movimientos', categoria: 'documentos', titulo: 'Consulta de movimientos', descripcion: 'Obtén el reporte de tus cuentas, fondos, tarjetas y otros productos.', icono: '📊', tiempo: 'Inmediato', costo: 'Gratis' },
  { id: 'copia-trans', categoria: 'documentos', titulo: 'Copia de transacciones', descripcion: 'Descarga una copia de los movimientos que hiciste en una oficina.', icono: '🧾', tiempo: '1 día hábil', costo: 'Gratis' },
  { id: 'cert-tributario', categoria: 'documentos', titulo: 'Certificado tributario', descripcion: 'Solicita el reporte del cumplimiento de tus obligaciones.', icono: '🏛️', tiempo: 'Inmediato', costo: 'Gratis' },
  { id: 'extracto', categoria: 'documentos', titulo: 'Extracto bancario', descripcion: 'Solicita el reporte de todas las transacciones de tus productos.', icono: '📑', tiempo: 'Inmediato', costo: 'Gratis' },
  { id: 'paz-salvo', categoria: 'documentos', titulo: 'Paz y salvo', descripcion: 'Certifica que estás al día con tus obligaciones.', icono: '✅', tiempo: '2 días hábiles', costo: 'Gratis' },
  { id: 'bloqueo', categoria: 'productos', titulo: 'Bloquear tarjeta', descripcion: 'Bloquea tu tarjeta débito o crédito en caso de pérdida o robo.', icono: '🔒', tiempo: 'Inmediato', costo: 'Gratis', masUsado: true },
  { id: 'tarifas', categoria: 'productos', titulo: 'Consultar tarifas', descripcion: 'Conoce el costo de tus productos y transacciones.', icono: '🏷️', tiempo: 'Inmediato', costo: 'Gratis' },
  { id: 'cancelar', categoria: 'productos', titulo: 'Cancelar un producto', descripcion: 'Solicita la cancelación de una cuenta o tarjeta.', icono: '✂️', tiempo: '3 días hábiles', costo: 'Gratis' },
  { id: 'act-datos', categoria: 'datos', titulo: 'Actualizar datos personales', descripcion: 'Cambia tu dirección, correo o celular.', icono: '👤', tiempo: 'Inmediato', costo: 'Gratis' },
  { id: 'soportes', categoria: 'datos', titulo: 'Cargar soportes de quejas', descripcion: 'Adjunta documentos a una queja o reclamo ya creado.', icono: '📎', tiempo: '1 día hábil', costo: 'Gratis' },
]

// Búsqueda: ignora tildes y mayúsculas, y mira tanto el título como la descripción.
// Si no se escribe nada, no devuelve resultados.
// Búsqueda sin tildes ni mayúsculas: "certi" encuentra "Certificado bancario" y "Certificado tributario"
const normalizar = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
export const coincide = (t, q) => normalizar(`${t.titulo} ${t.descripcion}`).includes(normalizar(q.trim()))
export const buscarTramites = (q, lista = tramites) => {
  if (!q.trim()) return []
  return lista.filter((t) => coincide(t, q))
}
