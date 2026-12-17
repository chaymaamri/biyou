import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice.js";
import { formatPrice } from "../config.js";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const outOfStock = product.stock === 0;

  return (
    <div className="card">
      <Link to={`/produit/${product._id}`}>
        <img src={product.image} alt={product.name} className="card-image" />
      </Link>
      <div className="card-body">
        <p className="card-category">{product.category}</p>
        <h3 className="card-title">
          <Link to={`/produit/${product._id}`}>{product.name}</Link>
        </h3>
        <p className="price">
          {formatPrice(product.price)}
          {product.oldPrice && <span className="old-price">{formatPrice(product.oldPrice)}</span>}
        </p>
        <button
          className="btn btn-small"
          disabled={outOfStock}
          onClick={() => dispatch(addToCart({ product }))}
        >
          {outOfStock ? "Rupture de stock" : "Ajouter au panier"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
