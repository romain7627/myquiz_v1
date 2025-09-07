import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import type { Role } from "../types";


export default function ProtectedRoute({ children, role }: { children: JSX.Element; role?: Role }) {
const { user } = useAuth();
const loc = useLocation();


if (!user) return <Navigate to="/login" replace state={{ from: loc }} />;
if (role && user.role !== role) return <Navigate to="/" replace />;
return children;
}