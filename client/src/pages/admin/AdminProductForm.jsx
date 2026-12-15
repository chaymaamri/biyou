import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api.js";
import { MATERIALS } from "../../config.js";
import AdminMenu from "../../components/AdminMenu.jsx";

const emptyProduct = {
  name: "",
  description: "",
  price: "",
  oldPrice: "",
  category: "",
  material: "Plaqué or",
  image: "/images/placeholders/product.svg",
  stock: 0,
  isFeatured: false,
};

// Le même formulaire sert à ajouter (POST) et à modifier (PUT) un produit
function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [product, setProduct] = useState(emptyProduct);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/categories").then((data) => setCategories(data));
    if (id) {
      api("/products/" + id)
        .then((data) => setProduct({ ...emptyProduct, ...data, oldPrice: data.oldPrice || "" }))
        .catch((err) => setError(err.message));
    }
  }, [id]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setProduct({ ...product, [name]: type === "checkbox" ? checked : value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const body = {
      name: product.name,
      description: product.description,
      price: Number(product.price),
      category: product.category,
      material: product.material,
      image: product.image,
      stock: Number(product.stock),
      isFeatured: product.isFeatured,
    };
    if (product.oldPrice) {
      body.oldPrice = Number(product.oldPrice);
    }

    try {
      if (isEdit) {
        await api("/products/" + id, "PUT", body);
      } else {
        await api("/products", "POST", body);
      }
      navigate("/admin/produits");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>{isEdit ? "Modifier le produit" : "Nouveau produit"}</h1>
      <AdminMenu />

      <form className="form wide" onSubmit={handleSubmit}>
        {error && <p className="alert alert-error">{error}</p>}

        <label>Nom
          <input name="name" value={product.name} onChange={handleChange} required />
        </label>
        <label>Description
          <textarea name="description" value={product.description} onChange={handleChange} rows="3" />
        </label>
        <div className="row">
          <label>Prix (DT)
            <input type="number" step="0.001" name="price" value={product.price} onChange={handleChange} required />
          </label>
          <label>Ancien prix (optionnel)
            <input type="number" step="0.001" name="oldPrice" value={product.oldPrice} onChange={handleChange} />
          </label>
          <label>Stock
            <input type="number" min="0" name="stock" value={product.stock} onChange={handleChange} />
          </label>
        </div>
        <div className="row">
          <label>Catégorie
            <select name="category" value={product.category} onChange={handleChange} required>
              <option value="">Choisir...</option>
              {categories.map((c) => (
                <option key={c._id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </label>
          <label>Matière
            <select name="material" value={product.material} onChange={handleChange}>
              {MATERIALS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </label>
        </div>
        <label>Image (chemin dans client/public ou lien https://...)
          <input name="image" value={product.image} onChange={handleChange} />
        </label>
        {product.image && <img src={product.image} alt="Aperçu" className="preview" />}
        <label className="checkbox">
          <input type="checkbox" name="isFeatured" checked={product.isFeatured} onChange={handleChange} />
          Afficher sur la page d'accueil (coup de cœur)
        </label>

        <button className="btn">{isEdit ? "Enregistrer" : "Ajouter"}</button>
      </form>
    </div>
  );
}

export default AdminProductForm;
