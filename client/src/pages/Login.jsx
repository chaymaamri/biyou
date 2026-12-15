import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      const user = await login(email, password);
      // L'admin va vers son tableau de bord, le client vers son compte
      navigate(user.role === "admin" ? "/admin" : "/compte");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container narrow">
      <form className="form" onSubmit={handleSubmit}>
        <h1>Connexion</h1>
        {error && <p className="alert alert-error">{error}</p>}

        <label>Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>Mot de passe
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        <button className="btn">Se connecter</button>
        <p>Pas encore de compte ? <Link to="/inscription">Créer un compte</Link></p>
      </form>
    </div>
  );
}

export default Login;
