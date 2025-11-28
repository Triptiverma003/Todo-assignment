// src/router.tsx

import { Routes, Route } from "react-router-dom";

// Auth Pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

// Todo Pages
import Dashboard from "./pages/todos/TodoList";     // ✔ Corrected import
import AddTodoPage from "./pages/todos/AddTodo";    // ✔ Corrected import
import EditTodoPage from "./pages/todos/EditTodoPage";  // ✔ Added

// Protected Route Wrapper
import ProtectedRoute from "./components/layout/ProtectedRoute";

export default function Router() {
  return (
    <Routes>
      {/* ⭐ Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      {/* ⭐ Dashboard (Protected) */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* ⭐ Add Todo (Protected) */}
      <Route
        path="/add"
        element={
          <ProtectedRoute>
            <AddTodoPage />
          </ProtectedRoute>
        }
      />

      {/* ⭐ Edit Todo (Protected) */}
      <Route
        path="/edit/:id"
        element={
          <ProtectedRoute>
            <EditTodoPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
