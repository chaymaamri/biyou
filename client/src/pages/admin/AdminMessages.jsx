import { useEffect, useState } from "react";
import { api } from "../../api.js";
import { formatDate } from "../../config.js";
import AdminMenu from "../../components/AdminMenu.jsx";

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");

  function loadMessages() {
    api("/messages")
      .then((data) => setMessages(data))
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadMessages();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Supprimer ce message ?")) return;
    try {
      await api("/messages/" + id, "DELETE");
      loadMessages();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>Messages</h1>
      <AdminMenu />
      {error && <p className="alert alert-error">{error}</p>}
      {messages.length === 0 && <p>Aucun message.</p>}

      {messages.map((m) => (
        <div key={m._id} className="order-box">
          <p>
            <strong>{m.name}</strong> ({m.email}) — {formatDate(m.createdAt)}
          </p>
          {m.subject && <p><strong>Sujet :</strong> {m.subject}</p>}
          <p>{m.message}</p>
          <button className="link-button danger" onClick={() => handleDelete(m._id)}>Supprimer</button>
        </div>
      ))}
    </div>
  );
}

export default AdminMessages;
