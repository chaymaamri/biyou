import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      await register(name, email, password);
      navigate("/compte");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container narrow">
      <form className="form" onSubmit={handleSubmit}>
        <h1>Créer un compte</h1>
        {error && <p className="alert alert-error">{error}</p>}

        <label>Nom
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>Mot de passe (6 caractères minimum)
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength="6" />
        </label>

        <button className="btn">S'inscrire</button>
        <p>Déjà inscrit ? <Link to="/connexion">Se connecter</Link></p>
      </form>
    </div>
  );
}

export default Register;
