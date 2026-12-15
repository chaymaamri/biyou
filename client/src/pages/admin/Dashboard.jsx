import { useEffect, useState } from "react";
import { api } from "../../api.js";
import { formatPrice } from "../../config.js";
import AdminMenu from "../../components/AdminMenu.jsx";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/orders/stats")
      .then((data) => setStats(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="container">
      <h1>Administration</h1>
      <AdminMenu />

      {error && <p className="alert alert-error">{error}</p>}
      {!stats && !error && <p>Chargement...</p>}

      {stats && (
        <div className="stats">
          <div className="stat"><span>{formatPrice(stats.revenue)}</span>Chiffre d'affaires</div>
          <div className="stat"><span>{stats.totalOrders}</span>Commandes</div>
          <div className="stat"><span>{stats.pendingOrders}</span>En attente</div>
          <div className="stat"><span>{stats.totalProducts}</span>Produits</div>
          <div className="stat"><span>{stats.outOfStock}</span>En rupture</div>
          <div className="stat"><span>{stats.totalCustomers}</span>Clients</div>
          <div className="stat"><span>{stats.totalMessages}</span>Messages</div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
