import { useEffect, useState } from "react";
import { api } from "../../api.js";
import { formatPrice, formatDate, ORDER_STATUSES } from "../../config.js";
import AdminMenu from "../../components/AdminMenu.jsx";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");

  function loadOrders(status) {
    const query = status ? "?status=" + encodeURIComponent(status) : "";
    api("/orders" + query)
      .then((data) => setOrders(data.data))
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadOrders("");
  }, []);

  function handleFilter(event) {
    setFilter(event.target.value);
    loadOrders(event.target.value);
  }

  async function handleStatus(order, status) {
    if (status === "annulée" && !window.confirm("Annuler cette commande ? Le stock sera remis à jour.")) {
      return;
    }
    setError("");
    try {
      await api(`/orders/${order._id}/status`, "PATCH", { status });
      loadOrders(filter);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>Commandes</h1>
      <AdminMenu />

      <select value={filter} onChange={handleFilter}>
        <option value="">Tous les statuts</option>
        {ORDER_STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      {error && <p className="alert alert-error">{error}</p>}

      {orders.length === 0 && <p>Aucune commande.</p>}

      {orders.map((order) => (
        <div key={order._id} className="order-box">
          <p>
            <strong>N° {order._id.slice(-6).toUpperCase()}</strong> du {formatDate(order.createdAt)} —{" "}
            {order.fullName}, {order.phone}, {order.address}, {order.city}
          </p>
          <ul>
            {order.items.map((item) => (
              <li key={item._id}>{item.name} × {item.quantity} ({formatPrice(item.price)})</li>
            ))}
          </ul>
          {order.note && <p className="muted">Remarque : {order.note}</p>}
          <p>
            Total : <strong>{formatPrice(order.total)}</strong> — Statut :{" "}
            <select
              value={order.status}
              disabled={order.status === "annulée"}
              onChange={(e) => handleStatus(order, e.target.value)}
            >
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </p>
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;
