import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import type { UserRole } from '../types/User';


interface RoleRouteProps {
    allowedRoles: UserRole[];
}

export function RoleRoute({ allowedRoles }: RoleRouteProps) {
    const { user, loading } = useAuth();

    if (loading) return <p>Cargando...</p>;

    if (!user) return <Navigate to="/login" replace />;

    if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

    return <Outlet />;
}