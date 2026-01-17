import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CourseManagement from './pages/CourseManagement';
import ExamManagement from './pages/ExamManagement';
import UserManagement from './pages/UserManagement';
import AdminProfile from './pages/AdminProfile';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route publique - Login */}
        <Route path="/login" element={<Login />} />

        {/* Routes protégées */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="course-management" element={<CourseManagement />} />
          <Route path="exam-management" element={<ExamManagement />} />
          <Route path="user-management" element={<UserManagement />} />
          <Route path="admin-profile" element={<AdminProfile />} />
        </Route>

        {/* Redirection par défaut */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
