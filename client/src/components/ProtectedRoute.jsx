import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Page accessible seulement si l'utilisateur est connecté
export function PrivateRoute({ children }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/connexion" />;
  }
  return children;
}

// Page accessible seulement à l'administrateur
export function AdminRoute({ children }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/connexion" />;
  }
  if (user.role !== "admin") {
    return <Navigate to="/" />;
  }
  return children;
}
