// Petite fonction pour appeler l'API Express.
// Elle ajoute le token JWT dans le header Authorization quand l'utilisateur est connecté.
const API_URL = "/api";

export async function api(path, method = "GET", body) {
  const headers = { "Content-Type": "application/json" };

  const token = localStorage.getItem("token");
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(API_URL + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json();

  // Token expiré ou invalide : on déconnecte l'utilisateur
  if (response.status === 401 && token) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/connexion";
  }

  if (!response.ok) {
    // Erreurs de express-validator : on affiche tous les messages
    if (data.errors) {
      throw new Error(data.errors.map((e) => e.msg).join(" · "));
    }
    throw new Error(data.message || "Erreur du serveur");
  }

  return data;
}
