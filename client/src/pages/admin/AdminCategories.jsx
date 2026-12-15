import { useEffect, useState } from "react";
import { api } from "../../api.js";
import AdminMenu from "../../components/AdminMenu.jsx";

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function loadCategories() {
    api("/categories")
      .then((data) => setCategories(data))
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadCategories();
  }, []);

  async function handleAdd(event) {
    event.preventDefault();
    setError("");
    try {
      await api("/categories", "POST", { name, description });
      setName("");
      setDescription("");
      loadCategories();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRename(category) {
    const newName = window.prompt("Nouveau nom :", category.name);
    if (!newName || newName === category.name) return;
    try {
      await api("/categories/" + category._id, "PUT", { name: newName });
      loadCategories();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(category) {
    if (!window.confirm(`Supprimer la catégorie "${category.name}" ?`)) return;
    try {
      await api("/categories/" + category._id, "DELETE");
      loadCategories();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>Catégories</h1>
      <AdminMenu />

      <form className="inline-form" onSubmit={handleAdd}>
        <input placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} required />
        <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <button className="btn btn-small">Ajouter</button>
      </form>
      {error && <p className="alert alert-error">{error}</p>}

      <table className="table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr key={category._id}>
              <td>{category.name}</td>
              <td>{category.description}</td>
              <td className="actions">
                <button className="link-button" onClick={() => handleRename(category)}>Renommer</button>
                <button className="link-button danger" onClick={() => handleDelete(category)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminCategories;
