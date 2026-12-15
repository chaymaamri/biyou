import { NavLink } from "react-router-dom";

// Menu affiché en haut de toutes les pages admin
function AdminMenu() {
  return (
    <nav className="admin-menu">
      <NavLink to="/admin" end>Tableau de bord</NavLink>
      <NavLink to="/admin/produits">Produits</NavLink>
      <NavLink to="/admin/categories">Catégories</NavLink>
      <NavLink to="/admin/commandes">Commandes</NavLink>
      <NavLink to="/admin/clients">Clients</NavLink>
      <NavLink to="/admin/messages">Messages</NavLink>
    </nav>
  );
}

export default AdminMenu;
