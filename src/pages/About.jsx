const integrantes = [
  {
    nombre: 'Arevalo Escarrega Olinser Oswaldo',
    rol: 'Desarrollador Frontend',
    bio: 'Encargado de la arquitectura en React, creación de componentes reutilizables y lógica de filtrado dinámico.',
    foto: '/olinser.jpg',
  },
  {
    nombre: 'Cabrera Beatriz Merlyn Maria',
    rol: 'Diseño UI/UX y Estilos',
    bio: 'Responsable de la identidad visual en tonos pastel, diseño responsivo y experiencia de usuario intuitiva.',
    foto: '/merly.jpg',
  },
  {
    nombre: 'Cabrera Ramirez Julia Sofia',
    rol: 'Integración de API y Rutas',
    bio: 'Encargada del consumo de datos desde TheCatAPI, vistas de detalle y navegación con React Router.',
    foto: '/julia.jpg',
  },
  {
    nombre: 'Carlon Herrera Alexa Valentina',
    rol: 'Control de Calidad y Despliegue',
    bio: 'Responsable de las pruebas de rutas, manejo de errores 404 y despliegue en producción mediante Vercel.',
    foto: '/alexa.jpg',
  },
];

export default function About() {
  return (
    <section className="contenedor">
      <header className="encabezado">
        <h1>¿Quiénes somos?</h1>
        <p>Conoce al equipo detrás de este proyecto</p>
      </header>

      <div className="bloques-info">
        <div className="bloque-texto">
          <h2>Objetivo del Proyecto</h2>
          <p>
            Desarrollar una aplicación web funcional utilizando React JS y React Router,
            organizando la información en componentes reutilizables, filtros dinámicos y
            navegación fluida para ofrecer una experiencia intuitiva y atractiva.
          </p>
        </div>

        <div className="bloque-texto">
          <h2>¿Por qué elegimos TheCatAPI?</h2>
          <p>
            Elegimos TheCatAPI porque proporciona datos claros, rápidos y bien estructurados
            sobre distintas razas de gatos, junto con fotografías y características detalladas
            ideales para construir búsquedas y filtros interactivos en tiempo real.
          </p>
        </div>
      </div>

      <h2 className="titulo-seccion">Integrantes del Equipo</h2>
      <div className="grid-equipo">
        {integrantes.map((persona, index) => (
          <div key={index} className="tarjeta-equipo">
            <img src={persona.foto} alt={persona.nombre} />
            <h3>{persona.nombre}</h3>
            <span className="rol">{persona.rol}</span>
            <p>{persona.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
}