// Ayudas para mostrar dinero en pesos, limpiar números y calcular el 4x1000.
// $1.240.000 (formato colombiano, sin decimales)
export const cop = (n) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)

// Quita todo lo que no sea número: "350.000" -> 350000
export const soloNumeros = (txt) => Number(String(txt).replace(/\D/g, '')) || 0

// 4x1000 (GMF). Si la cuenta está marcada como exenta, no se cobra.
export const gmf = (valor, exenta) => (exenta ? 0 : Math.round(valor * 0.004))
