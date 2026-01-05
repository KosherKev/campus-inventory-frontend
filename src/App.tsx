import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Assets from './pages/Assets';
import AssetForm from './pages/AssetForm';
import Departments from './pages/Departments';
import DepartmentForm from './pages/DepartmentForm';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import AssetDetails from './pages/AssetDetails';
import MyItems from './pages/MyItems';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          
          <Route path="assets" element={<Assets />} />
          <Route path="assets/new" element={<AssetForm />} />
          <Route path="assets/edit/:id" element={<AssetForm />} />
          <Route path="assets/:id" element={<AssetDetails />} />
          
          <Route path="my-items" element={<MyItems />} />
          
          <Route path="departments" element={<Departments />} />
          <Route path="departments/new" element={<DepartmentForm />} />
          <Route path="departments/edit/:id" element={<DepartmentForm />} />

          <Route path="requests" element={<div>Requests Page (Coming Soon)</div>} />
          <Route path="users" element={<div>Users Page (Coming Soon)</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
