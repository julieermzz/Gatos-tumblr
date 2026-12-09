import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🐱 Gatos Tumblr
      </Link>
      <div className="navbar-links">
        <Link to="/">Inicio</Link>
        <Link to="/quienes-somos">¿Quiénes somos?</Link>
      </div>
    </nav>
  );
}