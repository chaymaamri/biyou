import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { api } from "../api.js";
import { addToCart } from "../redux/cartSlice.js";
import { formatPrice } from "../config.js";

function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    api("/products/" + id)
      .then((data) => setProduct(data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) {
    return (
      <div className="container">
        <p className="alert alert-error">{error}</p>
        <Link to="/boutique">Retour à la boutique</Link>
      </div>
    );
  }

  if (!product) {
    return <div className="container"><p>Chargement...</p></div>;
  }

  function handleAdd() {
    // La quantité doit rester entre 1 et le stock disponible
    const safeQuantity = Math.min(Math.max(quantity, 1), product.stock);
    dispatch(addToCart({ product, quantity: safeQuantity }));
    setAdded(true);
  }

  return (
    <div className="container product-detail">
      <img src={product.image} alt={product.name} className="product-image" />

      <div>
        <p className="card-category">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="price big">
          {formatPrice(product.price)}
          {product.oldPrice && <span className="old-price">{formatPrice(product.oldPrice)}</span>}
        </p>
        <p>{product.description}</p>
        <p><strong>Matière :</strong> {product.material}</p>

        {product.stock > 0 ? (
          <>
            <p className="in-stock">En stock ({product.stock} disponibles)</p>
            <div className="add-to-cart">
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
              <button className="btn" onClick={handleAdd}>Ajouter au panier</button>
            </div>
            {added && (
              <p className="alert alert-success">
                Produit ajouté ! <Link to="/panier">Voir le panier</Link>
              </p>
            )}
          </>
        ) : (
          <p className="out-of-stock">Rupture de stock</p>
        )}
      </div>
    </div>
  );
}

export default ProductDetail;
