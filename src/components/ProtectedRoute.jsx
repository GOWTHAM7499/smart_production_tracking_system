import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  // ❌ No token → force login
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // ✅ Token exists → allow page
  return children;
}

export default ProtectedRoute;
