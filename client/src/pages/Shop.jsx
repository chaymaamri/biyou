import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api.js";
import { MATERIALS } from "../config.js";
import ProductCard from "../components/ProductCard.jsx";

function Shop() {
  // Les filtres sont dans l'URL : /boutique?category=Bagues&sort=price&page=2
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/categories").then((data) => setCategories(data));
  }, []);

  // On recharge les produits à chaque changement des filtres
  useEffect(() => {
    api("/products?" + searchParams.toString())
      .then((data) => {
        setResult(data);
        setError("");
      })
      .catch((err) => setError(err.message));
  }, [searchParams]);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.target);

    // On garde seulement les champs remplis
    const params = {};
    for (const [key, value] of form.entries()) {
      if (value !== "") {
        params[key] = value;
      }
    }
    setSearchParams(params);
  }

  function goToPage(page) {
    const params = Object.fromEntries(searchParams);
    params.page = page;
    setSearchParams(params);
  }

  return (
    <div className="container shop">
      <h1>Boutique</h1>

      {/* key : le formulaire est recréé quand l'URL change, pour afficher les bonnes valeurs */}
      <form className="filters" onSubmit={handleSubmit} key={searchParams.toString()}>
        <input
          name="search"
          placeholder="Rechercher un bijou..."
          defaultValue={searchParams.get("search") || ""}
        />

        <select name="category" defaultValue={searchParams.get("category") || ""}>
          <option value="">Toutes les catégories</option>
          {categories.map((c) => (
            <option key={c._id} value={c.name}>{c.name}</option>
          ))}
        </select>

        <select name="material" defaultValue={searchParams.get("material") || ""}>
          <option value="">Toutes les matières</option>
          {MATERIALS.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>

        <input name="minPrice" type="number" min="0" placeholder="Prix min" defaultValue={searchParams.get("minPrice") || ""} />
        <input name="maxPrice" type="number" min="0" placeholder="Prix max" defaultValue={searchParams.get("maxPrice") || ""} />

        <select name="sort" defaultValue={searchParams.get("sort") || ""}>
          <option value="">Nouveautés</option>
          <option value="price">Prix croissant</option>
          <option value="-price">Prix décroissant</option>
          <option value="name">Nom (A-Z)</option>
        </select>

        <button type="submit" className="btn btn-small">Filtrer</button>
        <button type="button" className="btn btn-small btn-light" onClick={() => setSearchParams({})}>
          Réinitialiser
        </button>
      </form>

      {error && <p className="alert alert-error">{error}</p>}
      {!result && !error && <p>Chargement...</p>}

      {result && (
        <>
          <p className="muted">{result.totalProducts} produit(s)</p>

          {result.data.length === 0 && <p>Aucun produit ne correspond à votre recherche.</p>}

          <div className="grid">
            {result.data.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {result.totalPages > 1 && (
            <div className="pagination">
              <button className="btn btn-small btn-light" disabled={result.page === 1} onClick={() => goToPage(result.page - 1)}>
                Précédent
              </button>
              <span>Page {result.page} / {result.totalPages}</span>
              <button className="btn btn-small btn-light" disabled={result.page === result.totalPages} onClick={() => goToPage(result.page + 1)}>
                Suivant
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Shop;
