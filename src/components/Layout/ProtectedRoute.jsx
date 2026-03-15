import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// Blocks access to a page if the user is not logged in
export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
