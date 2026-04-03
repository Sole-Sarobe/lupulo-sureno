import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";
import navbarBg from "../assets/navbar-bg.png";

function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar-wrapper">
        <img src={navbarBg} alt="Lúpulo Sureño" className="navbar-banner-img" />

        <div className="navbar-overlay">
          <div className="navbar-menu">
            <Link to="/">Inicio</Link>
            <Link to="/cervezas">Cervezas</Link>
            <Link to="/nosotros">Nosotros</Link>
            <Link to="/contacto">Contacto</Link>

            <Link to="/cart" className="navbar-cart">
              <CartWidget />
            </Link>
          </div>
        </div>

        <div className="navbar-phone">+54 11 1234 5678</div>
      </div>
    </header>
  );
}

export default NavBar;