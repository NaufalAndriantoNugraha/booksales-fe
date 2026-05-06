import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("accessToken");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  if (!token || !userInfo) {
    return <Navigate to="/login" />;
  }

  if (role && userInfo.role !== role) {
    return <Navigate to="/" />;
  }

  return children;
}
