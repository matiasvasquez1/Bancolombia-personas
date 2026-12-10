// Logo de Bancolombia; al tocarlo lleva al inicio.
import { Link } from 'react-router-dom'
import './layout.css'
export default function Brand() {
  return <Link to="/" className="marca" aria-label="Ir al inicio"><span className="marca__icono" />Bancolombia</Link>
}
