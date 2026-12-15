import { Link } from "react-router-dom";
import { SHOP } from "../config.js";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>BIYOU</h3>
          <p>Des bijoux choisis avec soin, livrés partout en Tunisie. Paiement à la livraison.</p>
        </div>
        <div>
          <h3>Liens</h3>
          <ul>
            <li><Link to="/boutique">Boutique</Link></li>
            <li><Link to="/a-propos">À propos</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            <li>{SHOP.phone}</li>
            <li>{SHOP.email}</li>
            <li>{SHOP.address}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} BIYOU — Tous droits réservés</p>
        <p className="credits">Site créé par Chaima Amri et Ryma Mechlaoui</p>
      </div>
    </footer>
  );
}

export default Footer;
