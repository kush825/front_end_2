import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiClient } from '../../api/client';
import { Calendar, Clock, ChevronRight, Activity } from 'lucide-react';

const PatientDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const data = await apiClient('/appointments/my');
                setAppointments(data);
            } catch (err) {
                setError('Failed to load your appointments.');
            } finally {
                setLoading(false);
            }
        };
        fetchAppointments();
    }, []);

    if (loading) return <div className="h-full flex items-center justify-center"><div className="loader loader-lg"></div></div>;

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary" style={{ background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        My Appointments
                    </h1>
                    <p className="text-muted mt-1">Manage your clinic visits and records</p>
                </div>
                <Link to="/patient/book" className="btn btn-primary shadow-lg border border-primary/50">
                    <Calendar size={18} /> Book New
                </Link>
            </div>

            {error && (
                <div className="glass-card mb-6 p-4 border-l-4 border-danger" style={{ borderLeftColor: 'var(--danger)' }}>
                    <p className="text-danger text-sm font-medium">{error}</p>
                </div>
            )}

            <div className="grid-cards">
                {appointments.map((apt) => {
                    const displayStatus = apt.queueEntry?.status || apt.status;
                    return (
                        <Link to={`/patient/appointment/${apt.id}`} key={apt.id} className="glass-card flex flex-col hover:border-primary/50 cursor-pointer transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-2 text-primary font-semibold">
                                    <Calendar size={16} />
                                    {new Date(apt.appointmentDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                                </div>
                                <span className={`badge ${displayStatus === 'waiting' || displayStatus === 'queued' ? 'badge-warning' :
                                    displayStatus === 'in_progress' ? 'badge-info' :
                                        displayStatus === 'done' ? 'badge-success' : 'badge-danger'
                                    }`}>
                                    {displayStatus.replace('_', ' ')}
                                </span>
                            </div>

                            <div className="flex flex-col gap-2 text-muted text-sm mb-4">
                                <div className="flex items-center gap-2">
                                    <Clock size={14} /> Time Slot: {apt.timeSlot}
                                </div>
                                {apt.queueEntry && (
                                    <div className="flex items-center gap-2 text-white/90 font-medium">
                                        <Activity size={14} className="text-primary" /> Token: #{apt.queueEntry.tokenNumber}
                                    </div>
                                )}
                            </div>

                            <div className="mt-auto pt-4 border-t border-[var(--glass-border)] flex justify-between items-center text-sm font-medium text-white/80 group-hover:text-primary transition-colors">
                                <span>Appointment Details</span>
                                <ChevronRight size={16} />
                            </div>
                        </Link>
                    );
                })}
            </div>

            {appointments.length === 0 && !error && (
                <div className="glass-panel text-center py-16 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-muted">
                        <Activity size={32} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No Appointments Found</h3>
                    <p className="text-muted mb-6">You don't have any past or upcoming appointments.</p>
                    <Link to="/patient/book" className="btn btn-primary">
                        Book an Appointment Now
                    </Link>
                </div>
            )}
        </div>
    );
};

export default PatientDashboard;
