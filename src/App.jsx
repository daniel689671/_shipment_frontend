import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import AdminRoutes from "./routes/AdminRoutes";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Toaster } from "react-hot-toast"; // Toast notifications

function App() {
  const [loading, setLoading] = useState(true);
  const [superAdminExists, setSuperAdminExists] = useState(false);

  const isAuthenticated = !!localStorage.getItem("authToken");
  const userRole = localStorage.getItem("role"); // "SuperAdmin", "Admin", etc.

  // 🔍 Check from backend if SuperAdmin exists
  useEffect(() => {
    const checkSuperAdmin = async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/admin/check-superadmin"
        );
        setSuperAdminExists(res.data.superAdminExists);
      } catch (error) {
        console.error("Error checking SuperAdmin:", error);
      } finally {
        setLoading(false);
      }
    };
    checkSuperAdmin();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <BrowserRouter>
      {/* Toast Notifications */}
      <Toaster position="top-right" />

      <Routes>
        {/* 
           If NO SuperAdmin exists → show Register (first setup)
           If SuperAdmin exists → show Login
        */}
        {!superAdminExists ? (
          <Route
            path="/register"
            element={<Register />} // public for first-time setup
          />
        ) : (
          <Route
            path="/register"
            element={
              isAuthenticated && userRole === "SuperAdmin" ? (
                <Register />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        )}

        {/* 🔐 Login route */}
        <Route
          path="/login"
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
          }
        />

        {/*  Protected admin routes */}
        <Route
          path="/*"
          element={
            isAuthenticated ? <AdminRoutes /> : <Navigate to="/login" replace />
          }
        />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
