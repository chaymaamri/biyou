import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext.jsx";
import { selectCartCount } from "../redux/cartSlice.js";

function Header() {
  const { user, logout } = useAuth();
  const count = useSelector(selectCartCount);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate("/");
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <img src={import.meta.env.BASE_URL + "images/logo/logo.svg"} alt="BIYOU" width="100" height="50" />
        </Link>

        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
          Menu
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          <NavLink to="/" end onClick={closeMenu}>Accueil</NavLink>
          <NavLink to="/boutique" onClick={closeMenu}>Boutique</NavLink>
          <NavLink to="/a-propos" onClick={closeMenu}>À propos</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

          {user && user.role === "admin" && (
            <NavLink to="/admin" onClick={closeMenu}>Admin</NavLink>
          )}

          {user ? (
            <>
              <NavLink to="/compte" onClick={closeMenu}>Mon compte</NavLink>
              <button className="link-button" onClick={handleLogout}>Déconnexion</button>
            </>
          ) : (
            <NavLink to="/connexion" onClick={closeMenu}>Connexion</NavLink>
          )}

          <NavLink to="/panier" className="cart-link" onClick={closeMenu}>
            Panier <span className="badge">{count}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
