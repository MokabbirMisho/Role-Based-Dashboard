import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function PrivateRoute({ allowRoles }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (allowRoles && !allowRoles.includes(user.role)) {
    // If logged in but not allowed, send them to their own dashboard
    return <Navigate to="/overview" replace />;
  }
  return <Outlet />;
}
