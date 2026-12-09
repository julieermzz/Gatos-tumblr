import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="contenedor caja-centrada error-404">
      <h1>404</h1>
      <h2>¡Ups! Página no encontrada</h2>
      <p>La ruta que intentas abrir no existe o fue movida.</p>
      <Link to="/" className="btn-principal">
        Regresar a la página principal
      </Link>
    </section>
  );
}