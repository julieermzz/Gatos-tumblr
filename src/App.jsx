
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// PORTADA
function Portada() {
  return (
    <section className="portada">
      <div className="portada-contenido">
        <span className="etiqueta">♡ CAT LOVERS CLUB ♡</span>

        <h1>Bienvenidos a Gatos Tumblr 🐱</h1>

        <p>
          Un pequeño mundo lleno de ternura,
          michis y momentos adorables.
        </p>

        <Link to="/galeria" className="boton-portada">
          Explorar gatitos ♡
        </Link>
      </div>

      <div className="portada-foto">
        <img
          src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900"
          alt="Gatito adorable"
        />
        <span className="decoracion-gato">🐾</span>
      </div>
    </section>
  );
}

// GALERÍA DE GATOS
function GaleriaGatos() {
  const [gatos, setGatos] = useState([]);
  const [cargando, setCargando] = useState(true);

  const cargarGatos = async () => {
    setCargando(true);

    try {
      const respuesta = await fetch(
        'https://api.thecatapi.com/v1/images/search?limit=12'
      );

      if (!respuesta.ok) {
        throw new Error('No se pudieron cargar los gatitos');
      }

      const datos = await respuesta.json();

      console.log("Datos obtenidos de The Cat API:", datos);

      setGatos(datos);
    } catch (error) {
      console.error('Error al traer los gatitos:', error);
    }

    setCargando(false);
  };

  useEffect(() => {
    cargarGatos();
  }, []);

  return (
    <div className="pagina-galeria">
      <header className="encabezado">
        <h1>🐱 Nuestra galería</h1>
        <p>Una colección de michis para alegrar tu día ♡</p>

        <button
          onClick={cargarGatos}
          className="boton-recargar"
          disabled={cargando}
        >
          {cargando ? 'Buscando michis...' : '🔄 Ver nuevos gatos'}
        </button>
      </header>

      {cargando && gatos.length === 0 && (
        <p className="mensaje-carga">Cargando gatitos... 🐾</p>
      )}

      {!cargando && gatos.length === 0 && (
        <p className="mensaje-carga">
          No se pudieron cargar los gatitos. Intenta nuevamente 💗
        </p>
      )}

      <main className="galeria">
        {gatos.map((gato) => (
          <div key={gato.id} className="tarjeta-gato">
            <img
              src={gato.url}
              alt="Un gato lindo"
              loading="lazy"
            />
          </div>
        ))}
      </main>

      <div className="volver-inicio">
        <Link to="/">← Volver a portada</Link>
      </div>
    </div>
  );
}

// ACERCA DE
function AcercaDe() {
  return (
    <section className="acerca">
      <span>♡ SOBRE NOSOTROS ♡</span>

      <h1>Un mundo de michis 🐈</h1>

      <p>
        Gatos Tumblr es un pequeño espacio creado para
        compartir fotografías de gatitos aleatorios y
        disfrutar de su ternura.
      </p>

      <p>
        Esta página fue desarrollada utilizando React,
        Vite, React Router y The Cat API.
      </p>

      <div className="acerca-decoracion">
        ☕ 🐾 🩵 🐱 🌷
      </div>

      <Link to="/" className="boton-portada">
        Volver al inicio
      </Link>
    </section>
  );
}

// APLICACIÓN PRINCIPAL
function App() {
  return (
    <BrowserRouter basename="/Gatos-tumblr">

      <div className="contenedor">

        <nav className="barra-navegacion">
          <Link to="/" className="logo">
            🐱 Gatos Tumblr
          </Link>

          <div className="menu-links">
            <Link to="/">Inicio</Link>
            <Link to="/galeria">Galería</Link>
            <Link to="/acerca">Acerca de</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Portada />} />
          <Route path="/galeria" element={<GaleriaGatos />} />
          <Route path="/acerca" element={<AcercaDe />} />
        </Routes>

        <footer className="pie-pagina">
          <p>Hecho con ♡ y muchos michis 🐾</p>
          <span>Gatos Tumblr © 2026</span>
        </footer>

      </div>

    </BrowserRouter>
  );
}

export default App;
