import { Link } from "react-router-dom";
import "./header.css";
import Weather from "../weather/Weather.jsx";
import logo from "../../assets/logo.jpg";

function Header() {
  return (
    <header className="site-header">
      <div className="header-left">
        <div className="logo">
          <img src={logo} alt="Logo" />
        </div>
      </div>
      <nav className="nav">
        <Link to="/" className="nav-link">
          Hem
        </Link>
        <Link to="/about" className="nav-link">
          Om oss
        </Link>
        <Link to="/contact" className="nav-link">
          Kontakta oss
        </Link>
      </nav>
      <div className="header-weather">
        <Weather />
      </div>
    </header>
  );
}

export default Header;
