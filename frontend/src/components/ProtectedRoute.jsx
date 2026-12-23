import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute({ allowedRole }) {
  const { user, token, isAuthChecking } = useSelector((state) => state.auth);

  if (isAuthChecking) {
    return <p className="text-center mt-10">Checking authentication...</p>;
  }

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    return (
      <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
