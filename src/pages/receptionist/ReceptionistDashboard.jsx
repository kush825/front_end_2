import React, { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';
import { Calendar, User, Search, Play, CheckCircle, XCircle } from 'lucide-react';

const ReceptionistDashboard = () => {
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [queue, setQueue] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchQueue = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await apiClient(`/queue?date=${date}`);
            setQueue(data);
        } catch (err) {
            setError('Failed to load queue. ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQueue();
    }, [date]);

    const updateStatus = async (id, status) => {
        try {
            await apiClient(`/queue/${id}`, {
                method: 'PATCH',
                body: { status }
            });
            fetchQueue(); // Refresh queue
        } catch (err) {
            alert(err.message || 'Error updating status');
        }
    };

    return (
        <div className="animate-fade-in relative">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary" style={{ background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Daily Queue Management
                    </h1>
                    <p className="text-muted mt-1">Manage patient flow for the selected date</p>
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

            {error && (
                <div className="glass-card mb-6 p-4 border-l-4 border-danger" style={{ borderLeftColor: 'var(--danger)' }}>
                    <p className="text-danger text-sm font-medium">{error}</p>
                </div>
            )}

            {loading ? (
                <div className="text-center py-16"><div className="loader loader-lg"></div></div>
            ) : (
                <div className="glass-table-container">
                    <table className="glass-table">
                        <thead>
                            <tr>
                                <th>Token</th>
                                <th>Patient Name</th>
                                <th>Time Slot</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {queue.map((entry) => (
                                <tr key={entry.id}>
                                    <td className="font-bold text-lg text-primary">#{entry.tokenNumber}</td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                                <User size={14} className="text-muted" />
                                            </div>
                                            <span className="font-medium text-white/90">{entry.appointment?.patient?.name || 'Unknown Patient'}</span>
                                        </div>
                                    </td>
                                    <td className="text-muted">{entry.appointment?.timeSlot || 'N/A'}</td>
                                    <td>
                                        <span className={`badge ${entry.status === 'waiting' ? 'badge-warning' :
                                            entry.status === 'in_progress' ? 'badge-info' :
                                                entry.status === 'done' ? 'badge-success' : 'badge-danger'
                                            }`}>
                                            {entry.status.replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            {entry.status === 'waiting' && (
                                                <>
                                                    <button onClick={() => updateStatus(entry.id, 'in-progress')} className="btn flex items-center gap-1.5 py-1.5 px-3 bg-info/20 text-info hover:bg-info hover:text-white text-sm" title="Set In Progress">
                                                        <Play size={14} /> In Progress
                                                    </button>
                                                    <button onClick={() => updateStatus(entry.id, 'skipped')} className="btn flex items-center gap-1.5 py-1.5 px-3 bg-danger/20 text-danger hover:bg-danger hover:text-white text-sm" title="Skip Patient">
                                                        <XCircle size={14} /> Skip
                                                    </button>
                                                </>
                                            )}
                                            {entry.status === 'in_progress' && (
                                                <button onClick={() => updateStatus(entry.id, 'done')} className="btn flex items-center gap-1.5 py-1.5 px-3 bg-success/20 text-success hover:bg-success hover:text-white text-sm" title="Mark Done">
                                                    <CheckCircle size={14} /> Done
                                                </button>
                                            )}
                                            {(entry.status === 'done' || entry.status === 'skipped') && (
                                                <span className="text-muted text-sm italic">No actions</span>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {queue.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center py-12 text-muted">No appointments found for this date.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ReceptionistDashboard;
