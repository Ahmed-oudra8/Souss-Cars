import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../assets/logocars.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
faCarSide,
faHouse,
faPhone,
faUser,
faCircleUser,
faBars,
faXmark,
} from "@fortawesome/free-solid-svg-icons";

function Navbar() {
const location = useLocation();

const [isLoggedIn, setIsLoggedIn] = useState(
Boolean(localStorage.getItem("souss_token"))
);

const [role, setRole] = useState(
localStorage.getItem("souss_role")
);

const [menuOpen, setMenuOpen] = useState(false);

useEffect(() => {
setIsLoggedIn(Boolean(localStorage.getItem("souss_token")));
setRole(localStorage.getItem("souss_role"));
setMenuOpen(false);
}, [location.pathname]);

// Masquer Navbar dans les espaces privés
const isPrivatePage =
location.pathname.startsWith("/admin") ||
location.pathname.startsWith("/client");

if (isPrivatePage) return null;

const closeMenu = () => setMenuOpen(false);

return (
<nav className="navbar">

  {/* LOGO */}
  <Link to="/" className="logo" onClick={closeMenu}>
    <img src={logo} alt="SOUSS CARS" />
    <span>
      SOUSS<span className="logo-dark">CARS</span>
    </span>
  </Link>

  {/* MENU */}
  <div className={`nav-links ${menuOpen ? "active" : ""}`}>

    <NavLink to="/" end onClick={closeMenu}>
      <FontAwesomeIcon icon={faHouse} />
      Accueil
    </NavLink>

    <NavLink to="/cars" onClick={closeMenu}>
      <FontAwesomeIcon icon={faCarSide} />
      Nos voitures
    </NavLink>

    <NavLink to="/about" onClick={closeMenu}>
      À propos
    </NavLink>

    <NavLink to="/contact" onClick={closeMenu}>
      <FontAwesomeIcon icon={faPhone} />
      Contact
    </NavLink>

    {/* ESPACE CLIENT */}
    {isLoggedIn && role === "client" && (
      <NavLink to="/client/dashboard" onClick={closeMenu}>
        <FontAwesomeIcon icon={faCircleUser} />
        Mon espace
      </NavLink>
    )}

    {/* ADMINISTRATION */}
    {isLoggedIn && role === "admin" && (
      <NavLink to="/admin/dashboard" onClick={closeMenu}>
        <FontAwesomeIcon icon={faCircleUser} />
        Administration
      </NavLink>
    )}

    {/* UN SEUL BOUTON CONNEXION */}
    {!isLoggedIn && (
      <Link
        to="/login"
        className="login-btn"
        onClick={closeMenu}
      >
        <FontAwesomeIcon icon={faUser} />
        Connexion
      </Link>
    )}

  </div>

  {/* MENU MOBILE */}
  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Ouvrir le menu"
    aria-expanded={menuOpen}
  >
    <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
  </button>

</nav>

);
}

export default Navbar;