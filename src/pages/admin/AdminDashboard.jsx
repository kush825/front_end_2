import React, { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';
import { Activity, Users as UsersIcon, Building2, Stethoscope, UserCog } from 'lucide-react';

const AdminDashboard = () => {
    const [clinicDetails, setClinicDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchClinicData = async () => {
            try {
                const data = await apiClient('/admin/clinic');
                setClinicDetails(data);
            } catch (err) {
                setError('Failed to load clinic information.');
            } finally {
                setLoading(false);
            }
        };
        fetchClinicData();
    }, []);

    if (loading) {
        return <div className="h-full flex items-center justify-center"><div className="loader loader-lg"></div></div>;
    }

    if (error) {
        return <div className="glass-panel text-center"><p className="text-danger">{error}</p></div>;
    }

    const stats = [
        { label: 'Total Doctors', value: clinicDetails?.counts?.doctor || 0, icon: <Stethoscope size={24} className="text-primary" />, color: 'primary' },
        { label: 'Total Patients', value: clinicDetails?.counts?.patient || 0, icon: <Activity size={24} className="text-success" />, color: 'success' },
        { label: 'Total Receptionists', value: clinicDetails?.counts?.receptionist || 0, icon: <UserCog size={24} className="text-warning" />, color: 'warning' }
    ];

    return (
        <div className="animate-fade-in text-white space-y-6">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary" style={{ background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Admin Dashboard
                    </h1>
                    <p className="text-muted mt-1">Overview of your clinic's performance</p>
                </div>
            </div>

            <div className="glass-panel mb-8 flex items-center gap-6">
                <div className="p-4 rounded-2xl bg-primary/20 text-primary border border-primary/30">
                    <Building2 size={40} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold">{clinicDetails?.clinic?.name || 'My Clinic'}</h2>
                    <div className="flex gap-4 mt-2">
                        <span className="badge badge-info text-sm">Code: {clinicDetails?.clinic?.code || 'N/A'}</span>
                        <span className="text-muted text-sm flex items-center gap-1">
                            <UsersIcon size={14} />
                            {clinicDetails?.counts?.total || Object.values(clinicDetails?.counts || {}).reduce((a, b) => a + b, 0)} Total Users
                        </span>
                    </div>
                </div>
            </div>

            <h3 className="text-xl font-semibold mb-4 text-muted">Quick Statistics</h3>
            <div className="grid-cols-3">
                {stats.map((stat, idx) => (
                    <div key={idx} className="glass-card flex items-center gap-4">
                        <div className={`p-3 rounded-xl bg-${stat.color}/20 border border-${stat.color}/30`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-muted text-sm">{stat.label}</p>
                            <p className="text-3xl font-bold">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminDashboard;
