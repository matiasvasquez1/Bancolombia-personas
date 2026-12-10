// Cuentas, tarjetas y contactos de ejemplo (no reales) de la Sucursal Virtual.
// Datos simulados de la Sucursal Virtual (PERSONA 3). NO son datos reales.
// Usuario de prueba para entrar a la Sucursal Virtual
export const usuarioDemo = { usuario: 'demo', clave: '1234', claveDinamica: '123456', nombre: 'Matías', iniciales: 'MV' }

// Cuentas del usuario con su saldo. "exentaGMF" indica si se libra del cobro del 4x1000.
export const cuentas = [
  { id: 'aho-4521', tipo: 'Cuenta de ahorros', numero: '****4521', saldo: 1240000, exentaGMF: true, icono: '🐷' },
  { id: 'cte-8830', tipo: 'Cuenta corriente', numero: '****8830', saldo: 3150000, exentaGMF: false, icono: '🏦' },
]

// Tarjeta de crédito con lo que se debe y el cupo disponible
export const tarjetas = [
  { id: 'tc-1177', tipo: 'Tarjeta de crédito Visa', numero: '****1177', deuda: 420000, cupo: 2580000, icono: '💳' },
]

// Personas guardadas a quienes se puede enviar plata
export const contactos = [
  { id: 1, nombre: 'Juan Pablo Arias', banco: 'Nequi', cuenta: '3004417220', aceptaTransfiya: true },
  { id: 2, nombre: 'Daniel Giraldo', banco: 'Davivienda', cuenta: '0042290115', aceptaTransfiya: false },
  { id: 3, nombre: 'Arriendo', banco: 'Banco de Bogotá', cuenta: '7781002934', aceptaTransfiya: false },
]

// Bancos disponibles para elegir al transferir
export const bancos = ['Nequi', 'Daviplata', 'Davivienda', 'Banco de Bogotá', 'BBVA', 'Banco de Occidente', 'Banco Caja Social']

// Las dos formas de enviar plata, con su costo, tiempo y tope
export const canales = {
  transfiya: { nombre: 'Transfiya', comision: 0, iva: 0, tiempo: 'Inmediato', tope: 3000000 },
  ach: { nombre: 'ACH', comision: 7290, iva: 0.19, tiempo: 'Mismo día hábil si envías antes de las 3:00 p. m.' },
}

// Últimos movimientos de la cuenta (negativo = salió plata, positivo = entró)
export const movimientos = [
  { fecha: '9 dic.', detalle: 'Pago PSE · Universidad de Caldas', valor: -385000 },
  { fecha: '8 dic.', detalle: 'Transfiya recibida · Daniel G.', valor: 45000 },
  { fecha: '6 dic.', detalle: 'Compra · Supermercado', valor: -86400 },
  { fecha: '5 dic.', detalle: 'Abono de nómina', valor: 1300000 },
  { fecha: '2 dic.', detalle: 'Retiro cajero', valor: -200000 },
]
