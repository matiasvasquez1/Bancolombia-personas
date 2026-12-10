// Textos y datos de ejemplo (no reales) que se muestran en el inicio.
// Contenido del home (Persona 1). Datos simulados.
export const slides = [
  { id: 1, etiqueta: 'App Mi Bancolombia', titulo: 'Tu seguridad ahora en un solo lugar', texto: 'Maneja la seguridad de tu plata desde la app. Si notas algo fuera de lo normal, actúa de una desde tu celular.', boton: 'Descúbrelo', ruta: '/ayuda#seguridad', fondo: 'var(--amarillo)', visual: 'Tu seguridad\nen un solo\nlugar', badge: 'Seguridad', icono: '🛡️' },
  { id: 2, etiqueta: 'Transferencias', titulo: 'Envía plata sin costo con Transfiya', texto: 'Ve la comisión, el 4x1000 y el tiempo antes de confirmar. Sin sorpresas.', boton: 'Transferir ahora', ruta: '/sucursal/transferir', fondo: 'var(--verde-marca)', visual: '$0 de\ncomisión\ninmediato', badge: 'Transfiya', icono: '⚡' },
  { id: 3, etiqueta: 'Trámites digitales', titulo: 'Tus certificados en segundos', texto: 'Descarga certificados y extractos sin ir a una sucursal ni hacer filas.', boton: 'Ver trámites', ruta: '/tramites', fondo: 'var(--rosa)', visual: 'Sin filas,\nsin papeles', badge: 'Trámites', icono: '📄' },
]

export const accesosRapidos = [
  { texto: 'Certificados', icono: '📄', ruta: '/tramites' },
  { texto: 'Bloquear tarjeta', icono: '🔒', ruta: '/tramites?q=bloquear' },
  { texto: 'Tarifas', icono: '🏷️', ruta: '/tramites?q=tarifas' },
  { texto: 'Pagos', icono: '💳', ruta: '/sucursal' },
  { texto: 'Centro de Ayuda', icono: '❓', ruta: '/ayuda' },
  { texto: 'Solicita tu turno', icono: '🕒', ruta: '/ayuda' },
]

export const recomendaciones = [
  { chip: 'Beneficios con tu nómina', titulo: 'Dile sí al momento feliz del día', texto: 'Usa tu tarjeta débito de nómina y recibe un bono para un helado.', boton: 'Descubre cómo', color: 'var(--rosa)', icono: '🍦', ancho: 2 },
  { chip: 'Tu360Inmobiliario', titulo: 'Vende con respaldo y confianza', texto: 'Publica tu inmueble y recibe asesoría experta para vender con seguridad.', boton: 'Vender ahora', color: 'var(--verde-marca)', icono: '🏠', ancho: 1 },
  { chip: 'App Mi Bancolombia', titulo: 'Conoce tu puntaje crediticio', texto: 'Revísalo gratis en la app: Explorar › Día a Día › Tu puntaje.', boton: 'Conócelo ahora', color: 'var(--amarillo)', icono: '📈', ancho: 1 },
]

export const productos = [
  { etiqueta: 'Créditos', titulo: 'Financia lo que sueñas y necesitas', texto: 'Opciones para tus proyectos o ideas que necesitan apoyo financiero.', icono: '🏡', fondo: '#EFE7FA' },
  { etiqueta: 'Tarjetas de crédito', titulo: 'Paga, compra y gana puntos', texto: 'Con nuestras tarjetas de crédito tú también ganas.', icono: '💳', fondo: 'var(--amarillo-claro)' },
  { etiqueta: 'Seguros', titulo: 'Tu seguridad es la de todos', texto: 'Pensamos en ti y en la seguridad de tu familia.', icono: '🛡️', fondo: 'var(--verde-ok-claro)' },
]

export const preguntas = [
  { categoria: 'Documentos', pregunta: '¿Qué certificados puedo solicitar por la web?', respuesta: 'Bancario, tributario, de movimientos, extractos y paz y salvo. Se descargan al instante en PDF desde Trámites digitales.' },
  { categoria: 'Documentos', pregunta: '¿Cómo pido un extracto bancario por la web?', respuesta: 'Entra a Trámites digitales › Solicitud de documentos › Extracto bancario y elige el producto y el mes.' },
  { categoria: 'Documentos', pregunta: '¿Cómo consulto mi certificado tributario?', respuesta: 'En Trámites digitales › Certificado tributario. Lo descargas en PDF para tu declaración de renta.' },
  { categoria: 'Clave Dinámica', pregunta: '¿Qué hago si la Clave Dinámica no me llega?', respuesta: 'Abre la app Mi Bancolombia, ve a Clave Dinámica y genera una nueva. Cada clave dura 60 segundos.' },
  { categoria: 'Clave Dinámica', pregunta: '¿Por qué se bloqueó mi acceso?', respuesta: 'Después de 3 intentos fallidos el acceso se bloquea 30 minutos por seguridad. Puedes desbloquearlo desde la app en Perfil › Seguridad.' },
  { categoria: 'Transferencias', pregunta: '¿Cuánto cuesta transferir a otro banco?', respuesta: 'Con Transfiya es gratis e inmediato. Por ACH tiene costo y llega el mismo día hábil. Siempre verás el valor antes de confirmar.' },
  { categoria: 'Transferencias', pregunta: '¿Qué pasa si la transferencia falla?', respuesta: 'Te mostramos en pantalla si el dinero fue debitado o no, junto con un código de caso para que soporte lo revise.' },
  { categoria: 'Tarjetas', pregunta: '¿Cómo bloqueo mi tarjeta si la perdí?', respuesta: 'Usa el acceso rápido "Bloquear tarjeta" del inicio o la app. El bloqueo es inmediato y gratuito.' },
  { categoria: 'Tarjetas', pregunta: '¿Dónde consulto las tarifas de mis productos?', respuesta: 'En el acceso rápido "Tarifas" o en Trámites digitales › Consultar tarifas.' },
]
