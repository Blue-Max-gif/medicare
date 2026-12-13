import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext.js";
import ProtectedRoute from "./components/ProtectedRoute.js";
import Login from "./pages/Login.js";
import Dashboard from "./pages/Dashboard.js";
import Patients from "./pages/Patients.js";
import Doctors from "./pages/Doctors.js";
import Appointments from "./pages/Appointments.js";
import BedsWards from "./pages/BedsWards.js";
import Reports from "./pages/Reports.js";
import Settings from "./pages/Settings.js";

const pages = [
  ["/", Dashboard],
  ["/patients", Patients],
  ["/doctors", Doctors],
  ["/appointments", Appointments],
  ["/beds-wards", BedsWards],
  ["/reports", Reports],
  ["/settings", Settings]
];

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          {pages.map(([path, Page]) => (
            <Route key={path} path={path} element={<ProtectedRoute><Page /></ProtectedRoute>} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
