import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Layout from './components/Layout';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import PatientDashboard from './pages/patient/PatientDashboard';
import BookAppointment from './pages/patient/BookAppointment';
import AppointmentDetails from './pages/patient/AppointmentDetails';

import ReceptionistDashboard from './pages/receptionist/ReceptionistDashboard';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import DoctorPrescription from './pages/doctor/DoctorPrescription';
import DoctorReport from './pages/doctor/DoctorReport';

// Removed Placholder Pages

const AuthGuard = ({ children, allowedRoles }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="h-screen w-full flex items-center justify-center"><div className="loader loader-lg"></div></div>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to their respective dashboard if they try to access unauthorized routes
    return <Navigate to={`/${user.role}`} replace />;
  }

  return children;
};

function App() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="h-screen w-full flex items-center justify-center"><div className="loader loader-lg"></div></div>;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={user ? <Navigate to={`/${user.role}`} replace /> : <Login />} />

        <Route element={<Layout />}>
          {/* Admin Routes */}
          <Route path="/admin" element={<AuthGuard allowedRoles={['admin']}><AdminDashboard /></AuthGuard>} />
          <Route path="/admin/users" element={<AuthGuard allowedRoles={['admin']}><AdminUsers /></AuthGuard>} />

          {/* Patient Routes */}
          <Route path="/patient" element={<AuthGuard allowedRoles={['patient']}><PatientDashboard /></AuthGuard>} />
          <Route path="/patient/book" element={<AuthGuard allowedRoles={['patient']}><BookAppointment /></AuthGuard>} />
          <Route path="/patient/appointment/:id" element={<AuthGuard allowedRoles={['patient']}><AppointmentDetails /></AuthGuard>} />


          {/* Receptionist Routes */}
          <Route path="/receptionist" element={<AuthGuard allowedRoles={['receptionist']}><ReceptionistDashboard /></AuthGuard>} />

          {/* Doctor Routes */}
          <Route path="/doctor" element={<AuthGuard allowedRoles={['doctor']}><DoctorDashboard /></AuthGuard>} />
          <Route path="/doctor/prescription" element={<AuthGuard allowedRoles={['doctor']}><DoctorPrescription /></AuthGuard>} />
          <Route path="/doctor/report" element={<AuthGuard allowedRoles={['doctor']}><DoctorReport /></AuthGuard>} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
