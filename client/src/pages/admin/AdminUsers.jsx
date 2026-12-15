import { useEffect, useState } from "react";
import { api } from "../../api.js";
import { formatDate } from "../../config.js";
import AdminMenu from "../../components/AdminMenu.jsx";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/users")
      .then((data) => setUsers(data.data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="container">
      <h1>Clients</h1>
      <AdminMenu />
      {error && <p className="alert alert-error">{error}</p>}

      <table className="table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Téléphone</th>
            <th>Ville</th>
            <th>Inscrit le</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.city}</td>
              <td>{formatDate(user.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminUsers;
