import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import { ROLES } from './utils/constants';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" />;

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect based on role if unauthorized
    return user.role === ROLES.ADMIN
      ? <Navigate to="/admin" />
      : <Navigate to="/dashboard" />;
  }

  return children;
};

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={
        user ? (
          <Navigate to={user.role === ROLES.ADMIN ? "/admin" : "/dashboard"} />
        ) : (
          <Login />
        )
      } />

      <Route path="/admin" element={
        <PrivateRoute allowedRoles={[ROLES.ADMIN]}>
          <AdminDashboard />
        </PrivateRoute>
      } />

      <Route path="/dashboard" element={
        <PrivateRoute allowedRoles={[ROLES.USER]}>
          <UserDashboard />
        </PrivateRoute>
      } />

      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <TaskProvider>
          <AppRoutes />
        </TaskProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
