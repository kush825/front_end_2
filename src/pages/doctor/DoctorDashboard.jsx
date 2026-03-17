import React, { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';
import { User, Activity, FileText, Pill, PlusSquare, XCircle, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DoctorDashboard = () => {
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [queue, setQueue] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const fetchQueue = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await apiClient(`/doctor/queue?date=${date}`);
            setQueue(data);
        } catch (err) {
            setError('Failed to load queue.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQueue();
    }, [date]);

    if (loading) return <div className="h-full flex items-center justify-center"><div className="loader loader-lg"></div></div>;

    return (
        <div className="animate-fade-in relative">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary" style={{ background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Patient Queue
                    </h1>
                    <p className="text-muted mt-1">Manage patient medical records and prescriptions</p>
                </div>

                <div className="glass-panel py-2 px-4 !rounded-xl flex items-center gap-3 w-full md:w-auto">
                    <Calendar className="text-primary w-5 h-5" />
                    <input
                        type="date"
                        className="bg-transparent border-none text-white outline-none font-medium w-full md:w-auto"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>
            </div>

            {error ? (
                <div className="glass-card mb-6 p-4 border-l-4 border-danger text-danger">{error}</div>
            ) : (
                <div className="grid-cards">
                    {queue.map((pat) => (
                        <div key={pat.id} className="glass-card flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
                                            <User size={20} className="text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg leading-tight">{pat.patientName}</h3>
                                            <p className="text-muted text-xs">Token: #{pat.tokenNumber}</p>
                                        </div>
                                    </div>
                                    <span className={`badge ${pat.status === 'in_progress' ? 'badge-info' :
                                        pat.status === 'waiting' ? 'badge-warning' : 'badge-success'
                                        }`}>
                                        {pat.status.replace('_', ' ')}
                                    </span>
                                </div>
                            </div>

                            <div className="flex gap-2 mt-6 pt-4 border-t border-[var(--glass-border)]">
                                <button
                                    onClick={() => navigate(`/doctor/prescription?id=${pat.appointmentId}`)}
                                    className="btn flex-1 bg-white/5 hover:bg-primary/20 hover:text-primary transition-colors py-2 px-3 text-sm"
                                >
                                    <Pill size={14} className="mr-1" /> Add Rx
                                </button>
                                <button
                                    onClick={() => navigate(`/doctor/report?id=${pat.appointmentId}`)}
                                    className="btn flex-1 bg-white/5 hover:bg-success/20 hover:text-success transition-colors py-2 px-3 text-sm"
                                >
                                    <FileText size={14} className="mr-1" /> Add Report
                                </button>
                            </div>
                        </div>
                    ))}

                    {queue.length === 0 && (
                        <div className="col-span-full glass-panel text-center py-16">
                            <Activity size={40} className="text-muted mx-auto mb-4" />
                            <h3 className="text-xl font-medium mb-1">Queue is Empty</h3>
                            <p className="text-muted text-sm">You have no patients waiting or in progress right now.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DoctorDashboard;
