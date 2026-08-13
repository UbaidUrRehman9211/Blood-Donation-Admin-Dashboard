import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Page Imports
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ManageDonors from './pages/ManageDonors';
import ManageRequests from './pages/ManageRequests';
import ManageVolunteers from './pages/ManageVolunteers';
import BloodCamps from './pages/BloodCamps';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Authentication Hub */}
        <Route path="/login" element={<Login />} />

        {/* Locked Internal Administration Infrastructure */}
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="donors" element={<ManageDonors />} />
            <Route path="blood-requests" element={<ManageRequests />} />
            <Route path="volunteers" element={<ManageVolunteers />} />
            <Route path="camps" element={<BloodCamps />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        {/* Global Catch-all Boundary redirection */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;