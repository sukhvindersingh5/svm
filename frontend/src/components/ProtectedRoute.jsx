import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect based on role if unauthorized
    switch(user.role) {
      case 'Admin': return <Navigate to="/admin-dashboard" replace />;
      case 'Technician': return <Navigate to="/technician-dashboard" replace />;
      case 'Requester': return <Navigate to="/user-dashboard" replace />;
      default: return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
