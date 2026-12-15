import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import ProductCard from "../components/ProductCard.jsx";

function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/categories")
      .then((data) => setCategories(data))
      .catch((err) => setError(err.message));

    api("/products?featured=true&limit=8")
      .then((data) => setProducts(data.data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <h1>Des bijoux qui vous ressemblent</h1>
          <p>Bagues, colliers, boucles d'oreilles et bracelets. Livraison partout en Tunisie, paiement à la livraison.</p>
          <Link to="/boutique" className="btn">Découvrir la boutique</Link>
        </div>
      </section>

      <div className="container">
        {error && <p className="alert alert-error">{error}</p>}

        <section className="section">
          <h2>Nos catégories</h2>
          <div className="categories">
            {categories.map((category) => (
              <Link
                key={category._id}
                to={`/boutique?category=${encodeURIComponent(category.name)}`}
                className="category-card"
              >
                <img src={category.image || "/images/placeholders/product.svg"} alt="" />
                <span>{category.name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Nos coups de cœur</h2>
          <div className="grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>

        <section className="section features">
          <div>
            <h3>Livraison 24 gouvernorats</h3>
            <p>Gratuite dès 150 DT, sinon 8 DT.</p>
          </div>
          <div>
            <h3>Paiement à la livraison</h3>
            <p>Vous payez en espèces à la réception.</p>
          </div>
          <div>
            <h3>Service client</h3>
            <p>Une question ? Écrivez-nous depuis la page Contact.</p>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;
