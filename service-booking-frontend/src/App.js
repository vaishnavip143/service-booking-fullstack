import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProviderDashboard from "./pages/provider/ProviderDashboard";
import UserServices from "./pages/user/UserServices";
import ProtectedRoute from "./app/components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Provider */}
        <Route
          path="/provider/dashboard"
          element={
            <ProtectedRoute role="PROVIDER">
              <ProviderDashboard />
            </ProtectedRoute>
          }
        />

        {/* Customer */}
        <Route
          path="/user/services"
          element={
            <ProtectedRoute role="CUSTOMER">
              <UserServices />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
