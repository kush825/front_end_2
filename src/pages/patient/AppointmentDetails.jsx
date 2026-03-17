import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiClient } from '../../api/client';
import { FileText, ArrowLeft, Pill, Activity, Calendar, Clock, Printer, Stethoscope } from 'lucide-react';

const AppointmentDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const result = await apiClient(`/appointments/${id}`);
                setData(result);
            } catch (err) {
                setError('Failed to load appointment details.');
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [id]);

    if (loading) return <div className="h-full flex items-center justify-center"><div className="loader loader-lg"></div></div>;
    if (error || !data) return <div className="glass-panel text-center text-danger py-16 text-lg">{error || 'Appointment Not Found'}</div>;

    const { appointment, prescription, report } = data;
    const displayStatus = appointment?.queueEntry?.status || appointment?.status;

    return (
        <div className="animate-fade-in max-w-5xl mx-auto space-y-8 pb-10">
            {/* Header Navigation */}
            <button
                onClick={() => navigate('/patient')}
                className="flex items-center gap-2 text-muted hover:text-white transition-colors text-sm w-fit bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:border-white/20"
            >
                <ArrowLeft size={16} /> Back to Appointments
            </button>

            {/* Hero Section */}
            <div className="relative overflow-hidden glass-panel !p-8 !rounded-2xl border-l-[6px] border-l-primary shadow-2xl">

                <div className="relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                        <div>
                            <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">Appointment Details</h1>
                            <p className="text-muted">Comprehensive details of your clinical visit</p>
                        </div>
                        <span className={`px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest ${displayStatus === 'queued' || displayStatus === 'waiting' ? 'bg-warning/20 text-warning border border-warning/30' :
                            displayStatus === 'in_progress' ? 'bg-info/20 text-info border border-info/30' :
                                displayStatus === 'done' ? 'bg-success/20 text-success border border-success/30' :
                                    'bg-danger/20 text-danger border border-danger/30'
                            }`}>
                            {displayStatus?.replace('_', ' ')}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-black/20 p-6 rounded-xl border border-white/5">
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/20 p-3 rounded-xl text-primary border border-primary/20">
                                <Calendar size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-muted uppercase tracking-wider mb-1 font-semibold">Scheduled For</p>
                                <p className="text-lg font-medium text-white/90">
                                    {new Date(appointment?.appointmentDate).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                </p>
                                <div className="flex items-center gap-1.5 text-primary mt-1 text-sm font-semibold">
                                    <Clock size={14} />
                                    {appointment?.timeSlot}
                                </div>
                            </div>
                        </div>

                        {appointment?.queueEntry ? (
                            <div className="flex items-start gap-4 md:border-l border-white/10 md:pl-6">
                                <div className="bg-info/20 p-3 rounded-xl text-info border border-info/20">
                                    <Activity size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-muted uppercase tracking-wider mb-1 font-semibold">Queue Token</p>
                                    <p className="text-2xl font-bold text-white tracking-tight">
                                        #{appointment.queueEntry.tokenNumber}
                                    </p>
                                    <p className="text-xs text-info mt-1 font-medium bg-info/10 px-2 py-0.5 rounded-md inline-block">
                                        Status: {appointment.queueEntry.status.toUpperCase()}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4 text-muted italic text-sm md:border-l border-white/10 md:pl-6">
                                Queue information is pending.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Medical Records Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Prescription Card */}
                <div className="glass-card shadow-xl relative overflow-hidden flex flex-col group hover:border-info/40 transition-all duration-300">

                    <div className="flex items-center justify-between mb-8 relative z-10 border-b border-white/10 pb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-gradient-to-br from-info/30 to-info/10 text-info shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                                <Pill size={24} />
                            </div>
                            <h2 className="text-2xl font-bold text-white tracking-tight">Prescription</h2>
                        </div>
                    </div>

                    <div className="relative z-10 flex-grow flex flex-col">
                        {prescription ? (
                            <div className="flex-grow flex flex-col">
                                <div className="mb-6">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-info mb-3 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-info"></span>
                                        Prescribed Medicines
                                    </p>
                                    <div className="bg-black/30 p-5 rounded-xl border border-white/5 font-mono text-sm leading-relaxed text-white/90 shadow-inner">
                                        {prescription.medicines}
                                    </div>
                                </div>
                                {prescription.notes && (
                                    <div className="mb-6">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">Doctor's Instructions</p>
                                        <p className="text-sm text-white/80 border-l-2 border-info/50 pl-3 py-1 italic">
                                            "{prescription.notes}"
                                        </p>
                                    </div>
                                )}
                                <div className="mt-auto pt-6 border-t border-white/5">
                                    <button
                                        onClick={() => window.print()}
                                        className="w-full flex items-center justify-center gap-2 bg-info/10 hover:bg-info text-info hover:text-white border border-info/30 hover:border-info py-3 rounded-xl transition-all duration-300 font-medium font-semibold shadow-[0_0_20px_rgba(56,189,248,0.1)] hover:shadow-[0_0_30px_rgba(56,189,248,0.3)]"
                                    >
                                        <Printer size={18} /> Print Prescription
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full py-12 text-center opacity-70">
                                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-muted">
                                    <Pill size={24} />
                                </div>
                                <p className="text-white font-medium mb-1">No Prescription Yet</p>
                                <p className="text-muted text-sm max-w-[200px]">The doctor has not added medicines for this visit.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Medical Report Card */}
                <div className="glass-card shadow-xl relative overflow-hidden flex flex-col group hover:border-success/40 transition-all duration-300">

                    <div className="flex items-center justify-between mb-8 relative z-10 border-b border-white/10 pb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-gradient-to-br from-success/30 to-success/10 text-success shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                                <Stethoscope size={24} />
                            </div>
                            <h2 className="text-2xl font-bold text-white tracking-tight">Medical Report</h2>
                        </div>
                    </div>

                    <div className="relative z-10 flex-grow flex flex-col">
                        {report ? (
                            <div className="flex-grow flex flex-col">
                                <div className="mb-6">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-success mb-3 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-success"></span>
                                        Diagnosis
                                    </p>
                                    <div className="bg-success/5 p-4 rounded-xl border border-success/20 text-success/90 font-medium shadow-inner">
                                        {report.diagnosis}
                                    </div>
                                </div>

                                {report.tests && (
                                    <div className="mb-6">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">Recommended Tests</p>
                                        <ul className="list-disc list-inside text-sm text-white/80 space-y-1 ml-1">
                                            {report.tests.split('\n').filter(t => t.trim()).map((test, i) => (
                                                <li key={i}>{test}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {report.remarks && (
                                    <div className="mb-6">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">Additional Remarks</p>
                                        <p className="text-sm text-white/70 bg-black/20 p-3 rounded-lg border border-white/5">
                                            {report.remarks}
                                        </p>
                                    </div>
                                )}

                                <div className="mt-auto pt-6 border-t border-white/5">
                                    <button
                                        onClick={() => window.print()}
                                        className="w-full flex items-center justify-center gap-2 bg-success/10 hover:bg-success text-success hover:text-white border border-success/30 hover:border-success py-3 rounded-xl transition-all duration-300 font-medium font-semibold shadow-[0_0_20px_rgba(34,197,94,0.1)] hover:shadow-[0_0_30px_rgba(34,197,94,0.3)]"
                                    >
                                        <Printer size={18} /> Print Medical Report
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full py-12 text-center opacity-70">
                                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-muted">
                                    <FileText size={24} />
                                </div>
                                <p className="text-white font-medium mb-1">No Report Yet</p>
                                <p className="text-muted text-sm max-w-[200px]">The medical analysis report is pending.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="text-center text-xs text-muted pt-6 border-t border-white/5">
                Printed clinical documents are subject to verification by the clinic receptionist.
            </div>
        </div>
    );
};

export default AppointmentDetails;
