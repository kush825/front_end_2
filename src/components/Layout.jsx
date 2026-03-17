import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard, Users, Calendar, Clock,
    Stethoscope, LogOut, Activity, Pill, FileText
} from 'lucide-react';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const getNavItems = () => {
        const role = user?.role;
        switch (role) {
            case 'admin':
                return [
                    { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
                    { path: '/admin/users', label: 'Manage Users', icon: <Users size={20} /> },
                ];
            case 'patient':
                return [
                    { path: '/patient', label: 'My Appointments', icon: <Calendar size={20} /> },
                    { path: '/patient/book', label: 'Book Appointment', icon: <Activity size={20} /> },
                ];
            case 'receptionist':
                return [
                    { path: '/receptionist', label: 'Daily Queue', icon: <Clock size={20} /> },
                ];
            case 'doctor':
                return [
                    { path: '/doctor', label: "Today's Queue", icon: <Stethoscope size={20} /> },
                    { path: '/doctor/prescription', label: 'Add Prescription', icon: <Pill size={20} /> },
                    { path: '/doctor/report', label: 'Add Medical Report', icon: <FileText size={20} /> },
                ];
            default:
                return [];
        }
    };

    return (
        <div className="app-container">
            <div className="bg-orb bg-orb-1"></div>
            <div className="bg-orb bg-orb-2"></div>

            <aside className="sidebar">
                <div className="mb-8">
                    <span className="sidebar-title flex items-center gap-2">
                        <Activity className="text-primary" />
                        Clinic CMS
                    </span>
                    {user && (
                        <div className="p-3 mb-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                            <p className="font-semibold text-sm">{user.name || 'User'}</p>
                            <div className="flex justify-between items-center mt-1">
                                <span className="badge badge-info text-[10px]">{user.role}</span>
                                <span className="text-xs text-muted font-mono">{user.clinicCode}</span>
                            </div>
                        </div>
                    )}
                </div>

                <nav className="flex-1 flex flex-col gap-1">
                    {getNavItems().map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path.split('/').length === 2} // Exact match for base role routes
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            {item.icon}
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <button
                    onClick={handleLogout}
                    className="nav-item text-danger hover:bg-danger/10 hover:text-danger border border-transparent mt-auto"
                    style={{ cursor: 'pointer' }}
                >
                    <LogOut size={20} />
                    Sign Out
                </button>
            </aside>

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
