import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard    from './pages/Dashboard';
import Login        from './pages/Login';
import Register     from './pages/Register';
import Transactions from './pages/Transactions';
import Budgets      from './pages/Budgets';
import Categories   from './pages/Categories';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          }/>
          <Route path="/transactions" element={
            <ProtectedRoute><Transactions /></ProtectedRoute>
          }/>
          <Route path="/budgets" element={
            <ProtectedRoute><Budgets /></ProtectedRoute>
          }/>
          <Route path="/categories" element={
            <ProtectedRoute><Categories /></ProtectedRoute>
          }/>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;