import { useEffect, useState } from "react";
import { api } from "../api.js";
import { formatPrice, formatDate } from "../config.js";

function Account() {
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api("/users/profile").then((data) => setProfile(data));
    api("/orders/mine").then((data) => setOrders(data));
  }, []);

  function handleChange(event) {
    setProfile({ ...profile, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      const data = await api("/users/profile", "PUT", {
        name: profile.name,
        phone: profile.phone,
        address: profile.address,
        city: profile.city,
      });
      setMessage(data.message);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container account">
      <section>
        <h1>Mon compte</h1>
        {!profile && <p>Chargement...</p>}
        {profile && (
          <form className="form" onSubmit={handleSubmit}>
            {message && <p className="alert alert-success">{message}</p>}
            {error && <p className="alert alert-error">{error}</p>}
            <p className="muted">{profile.email}</p>
            <label>Nom
              <input name="name" value={profile.name} onChange={handleChange} required />
            </label>
            <label>Téléphone
              <input name="phone" value={profile.phone} onChange={handleChange} />
            </label>
            <label>Adresse
              <input name="address" value={profile.address} onChange={handleChange} />
            </label>
            <label>Ville
              <input name="city" value={profile.city} onChange={handleChange} />
            </label>
            <button className="btn">Enregistrer</button>
          </form>
        )}
      </section>

      <section>
        <h2>Mes commandes</h2>
        {orders.length === 0 && <p>Vous n'avez pas encore passé de commande.</p>}
        {orders.map((order) => (
          <div key={order._id} className="order-box">
            <p>
              <strong>Commande n° {order._id.slice(-6).toUpperCase()}</strong> du {formatDate(order.createdAt)}
              <span className={"status status-" + order.status.replace(" ", "-")}>{order.status}</span>
            </p>
            <ul>
              {order.items.map((item) => (
                <li key={item._id}>{item.name} × {item.quantity}</li>
              ))}
            </ul>
            <p>Total : <strong>{formatPrice(order.total)}</strong></p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Account;
