import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { api } from "../api.js";
import {
  selectCartItems,
  selectCartSubtotal,
  clearCart,
} from "../redux/cartSlice.js";
import { formatPrice, SHIPPING_FEE, FREE_SHIPPING_FROM } from "../config.js";

function Checkout() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const [form, setForm] = useState({ fullName: "", phone: "", address: "", city: "", note: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState(null);

  // On pré-remplit le formulaire avec les informations du profil
  useEffect(() => {
    api("/users/profile").then((user) => {
      setForm((current) => ({
        ...current,
        fullName: user.name,
        phone: user.phone,
        address: user.address,
        city: user.city,
      }));
    });
  }, []);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await api("/orders", "POST", {
        ...form,
        // On envoie seulement l'id et la quantité : le serveur calcule les prix
        items: items.map((item) => ({ product: item._id, quantity: item.quantity })),
      });
      setOrder(data.data);
      dispatch(clearCart());
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  // Commande confirmée
  if (order) {
    return (
      <div className="container narrow">
        <h1>Merci pour votre commande !</h1>
        <p className="alert alert-success">
          Votre commande n° {order._id.slice(-6).toUpperCase()} a bien été enregistrée.
        </p>
        <p>Total à payer à la livraison : <strong>{formatPrice(order.total)}</strong></p>
        <p>Nous vous appellerons au {order.phone} pour confirmer la livraison.</p>
        <Link to="/compte" className="btn">Voir mes commandes</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container">
        <p>Votre panier est vide.</p>
        <Link to="/boutique" className="btn">Voir la boutique</Link>
      </div>
    );
  }

  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;

  return (
    <div className="container checkout">
      <form className="form" onSubmit={handleSubmit}>
        <h1>Livraison</h1>
        {error && <p className="alert alert-error">{error}</p>}

        <label>Nom complet
          <input name="fullName" value={form.fullName} onChange={handleChange} required />
        </label>
        <label>Téléphone (8 chiffres)
          <input name="phone" value={form.phone} onChange={handleChange} required placeholder="22123456" />
        </label>
        <label>Adresse
          <input name="address" value={form.address} onChange={handleChange} required />
        </label>
        <label>Ville
          <input name="city" value={form.city} onChange={handleChange} required />
        </label>
        <label>Remarque (optionnel)
          <textarea name="note" value={form.note} onChange={handleChange} rows="3" />
        </label>

        <p className="muted">Paiement : en espèces à la livraison.</p>
        <button className="btn" disabled={loading}>
          {loading ? "Envoi..." : "Confirmer la commande"}
        </button>
      </form>

      <div className="summary">
        <h2>Récapitulatif</h2>
        {items.map((item) => (
          <p key={item._id}>
            {item.name} × {item.quantity} — {formatPrice(item.price * item.quantity)}
          </p>
        ))}
        <p>Livraison : {shipping === 0 ? "Gratuite" : formatPrice(shipping)}</p>
        <p className="total">Total : {formatPrice(subtotal + shipping)}</p>
      </div>
    </div>
  );
}

export default Checkout;
