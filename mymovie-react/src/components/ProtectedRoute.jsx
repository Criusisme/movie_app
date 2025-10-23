import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, roles }) {
  const token = localStorage.getItem('token');
  const userRoles = JSON.parse(localStorage.getItem('roles') || '[]');

  if (!token) return <Navigate to="/login" />;
  if (roles && !roles.some(role => userRoles.includes(role))) return <Navigate to="/login" />;
  return children;
}
