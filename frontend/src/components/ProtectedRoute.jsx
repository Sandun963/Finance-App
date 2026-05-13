import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return children;
} // ProtectedRoute component to restrict access to certain routes based on authentication status. If the user is not authenticated, they are redirected to the login page.

export default ProtectedRoute;