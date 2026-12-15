import { createContext, useContext, useState } from "react";
import { api } from "../api.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // On relit l'utilisateur sauvegardé dans le navigateur (localStorage)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  // Sauvegarde le token et l'utilisateur après connexion ou inscription
  function saveSession(data) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }

  async function login(email, password) {
    const data = await api("/auth/login", "POST", { email, password });
    return saveSession(data);
  }

  async function register(name, email, password) {
    const data = await api("/auth/register", "POST", { name, email, password });
    return saveSession(data);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
