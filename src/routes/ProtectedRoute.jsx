import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowRoles = [] }) {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (allowRoles.length > 0 && !allowRoles.includes(user.cargo)) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;