import { Link } from 'react-router-dom';

export default function CatCard({ cat }) {
  const imageUrl = cat.reference_image_id
    ? `https://cdn2.thecatapi.com/images/${cat.reference_image_id}.jpg`
    : 'https://via.placeholder.com/400x300?text=Sin+Imagen';

  return (
    <article className="tarjeta-gato">
      <img
        src={imageUrl}
        alt={cat.name}
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/400x300?text=Gato';
        }}
      />
      <div className="tarjeta-contenido">
        <span className="etiqueta">{cat.origin}</span>
        <h3>{cat.name}</h3>
        <p className="temperamento">{cat.temperament}</p>
        <Link to={`/gato/${cat.id}`} className="btn-principal">
          Ver detalles
        </Link>
      </div>
    </article>
  );
}