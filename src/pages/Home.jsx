import { useState, useEffect } from 'react';
import CatCard from '../components/CatCard';

const API_KEY = 'live_YPB4dIJK3hPFPmc7IAuQ6UYh3RUvxJOoRrexPwZ5l94y7iA3oIthiRKhB3Su9xb4';

export default function Home() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState('Todos');
  const [limit, setLimit] = useState(12);

  useEffect(() => {
    fetch('https://api.thecatapi.com/v1/breeds', {
      headers: {
        'x-api-key': API_KEY,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Error ${res.status} al consultar TheCatAPI`);
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setCats(data);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error al cargar TheCatAPI:', error);
        setErrorMsg('No se pudieron cargar los datos. Verifica tu API Key de TheCatAPI.');
        setLoading(false);
      });
  }, []);

  const origins = ['Todos', ...new Set(cats.map((cat) => cat.origin).filter(Boolean))];

  const filteredCats = cats
    .filter((cat) => {
      const matchesSearch =
        cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cat.temperament?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesOrigin =
        selectedOrigin === 'Todos' || cat.origin === selectedOrigin;
      return matchesSearch && matchesOrigin;
    })
    .slice(0, limit);

  return (
    <section className="contenedor">
      <header className="encabezado">
        <h1>🐱 Explora Razas de Gatos</h1>
        <p>Galería e información obtenida desde TheCatAPI</p>
      </header>

      <div className="barra-filtros">
        <input
          type="text"
          placeholder="Buscar por raza o temperamento..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-filtro"
        />

        <select
          value={selectedOrigin}
          onChange={(e) => setSelectedOrigin(e.target.value)}
          className="select-filtro"
        >
          {origins.map((origin) => (
            <option key={origin} value={origin}>
              Origen: {origin}
            </option>
          ))}
        </select>

        <select
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          className="select-filtro"
        >
          <option value={6}>Mostrar: 6</option>
          <option value={12}>Mostrar: 12</option>
          <option value={24}>Mostrar: 24</option>
          <option value={cats.length || 67}>Mostrar: Todos ({cats.length})</option>
        </select>
      </div>

      {loading ? (
        <p className="mensaje-estado">Cargando gatitos...</p>
      ) : errorMsg ? (
        <p className="mensaje-estado">{errorMsg}</p>
      ) : filteredCats.length === 0 ? (
        <p className="mensaje-estado">No se encontraron razas con esos filtros.</p>
      ) : (
        <div className="grid-gatos">
          {filteredCats.map((cat) => (
            <CatCard key={cat.id} cat={cat} />
          ))}
        </div>
      )}
    </section>
  );
}