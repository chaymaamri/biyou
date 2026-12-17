import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  selectCartSubtotal,
  updateQuantity,
  removeFromCart,
} from "../redux/cartSlice.js";
import { formatPrice, SHIPPING_FEE, FREE_SHIPPING_FROM } from "../config.js";

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);

  if (items.length === 0) {
    return (
      <div className="container">
        <h1>Panier</h1>
        <p>Votre panier est vide.</p>
        <Link to="/boutique" className="btn">Voir la boutique</Link>
      </div>
    );
  }

  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;

  return (
    <div className="container">
      <h1>Panier</h1>

      <table className="table">
        <thead>
          <tr>
            <th>Produit</th>
            <th>Prix</th>
            <th>Quantité</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td className="cart-product">
                <img src={item.image} alt="" />
                <Link to={`/produit/${item._id}`}>{item.name}</Link>
              </td>
              <td>{formatPrice(item.price)}</td>
              <td>
                <input
                  type="number"
                  min="1"
                  max={item.stock}
                  value={item.quantity}
                  onChange={(e) => {
                    const quantity = Math.min(Math.max(Number(e.target.value), 1), item.stock);
                    dispatch(updateQuantity({ productId: item._id, quantity }));
                  }}
                  className="quantity"
                />
              </td>
              <td>{formatPrice(item.price * item.quantity)}</td>
              <td>
                <button className="link-button danger" onClick={() => dispatch(removeFromCart(item._id))}>
                  Retirer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="summary">
        <p>Sous-total : <strong>{formatPrice(subtotal)}</strong></p>
        <p>Livraison : <strong>{shipping === 0 ? "Gratuite" : formatPrice(shipping)}</strong></p>
        {shipping > 0 && (
          <p className="muted">Livraison gratuite à partir de {formatPrice(FREE_SHIPPING_FROM)}</p>
        )}
        <p className="total">Total : {formatPrice(subtotal + shipping)}</p>
        <Link to="/commande" className="btn">Passer la commande</Link>
      </div>
    </div>
  );
}

export default Cart;
