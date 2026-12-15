import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api.js";
import { formatPrice } from "../../config.js";
import AdminMenu from "../../components/AdminMenu.jsx";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  function loadProducts() {
    api("/products?limit=100&sort=name")
      .then((data) => setProducts(data.data))
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function handleDelete(product) {
    if (!window.confirm(`Supprimer "${product.name}" ?`)) return;
    try {
      await api("/products/" + product._id, "DELETE");
      loadProducts();
    } catch (err) {
      setError(err.message);
    }
  }

  // PATCH : on modifie seulement le stock
  async function handleStock(product, stock) {
    try {
      await api("/products/" + product._id, "PATCH", { stock: Number(stock) });
      loadProducts();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>Produits</h1>
      <AdminMenu />

      <Link to="/admin/produits/nouveau" className="btn">+ Ajouter un produit</Link>
      {error && <p className="alert alert-error">{error}</p>}

      <table className="table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Nom</th>
            <th>Catégorie</th>
            <th>Prix</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td><img src={product.image} alt="" className="thumb" /></td>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{formatPrice(product.price)}</td>
              <td>
                <input
                  type="number"
                  min="0"
                  defaultValue={product.stock}
                  className="quantity"
                  onBlur={(e) => {
                    if (Number(e.target.value) !== product.stock) handleStock(product, e.target.value);
                  }}
                />
              </td>
              <td className="actions">
                <Link to={`/admin/produits/${product._id}`}>Modifier</Link>
                <button className="link-button danger" onClick={() => handleDelete(product)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminProducts;
