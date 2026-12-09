import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_KEY = 'live_YPB4dIJK3hPFPmc7IAuQ6UYh3RUvxJOoRrexPwZ5l94y7iA3oIthiRKhB3Su9xb4';

export default function CatDetail() {
  const { id } = useParams();
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.thecatapi.com/v1/breeds/${id}`, {
      headers: {
        'x-api-key': API_KEY,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error('No encontrado');
        return res.json();
      })
      .then((data) => {
        setCat(data);
        setLoading(false);
      })
      .catch(() => {
        setCat(null);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="mensaje-estado">Cargando detalles...</p>;

  if (!cat) {
    return (
      <div className="contenedor caja-centrada">
        <h2>No se encontró información de este gato.</h2>
        <Link to="/" className="btn-principal">Volver al inicio</Link>
      </div>
    );
  }

  const imageUrl = cat.reference_image_id
    ? `https://cdn2.thecatapi.com/images/${cat.reference_image_id}.jpg`
    : 'https://via.placeholder.com/600x400?text=Sin+Imagen';

  return (
    <section className="contenedor">
      <div className="barra-volver">
        <Link to="/" className="btn-volver">← Regresar al listado</Link>
      </div>

      <div className="tarjeta-detalle">
        <img
          src={imageUrl}
          alt={cat.name}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/600x400?text=Gato';
          }}
        />
        <div className="info-detalle">
          <span className="etiqueta">{cat.origin}</span>
          <h1>{cat.name}</h1>
          <p className="descripcion">{cat.description}</p>

          <ul className="lista-datos">
            <li><strong>Temperamento:</strong> {cat.temperament}</li>
            <li><strong>Esperanza de vida:</strong> {cat.life_span} años</li>
            <li><strong>Peso promedio:</strong> {cat.weight?.metric} kg</li>
            <li><strong>Nivel de afecto:</strong> {cat.affection_level} / 5</li>
            <li><strong>Inteligencia:</strong> {cat.intelligence} / 5</li>
            <li><strong>Energía:</strong> {cat.energy_level} / 5</li>
          </ul>
        </div>
      </div>
    </section>
  );
}