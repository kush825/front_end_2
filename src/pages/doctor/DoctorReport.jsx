import React, { useState } from 'react';
import { apiClient } from '../../api/client';
import { FileText, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const DoctorReport = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialId = queryParams.get('id') || '';

    const [appointmentId, setAppointmentId] = useState(initialId);
    const [diagnosis, setDiagnosis] = useState('');
    const [tests, setTests] = useState('');
    const [remarks, setRemarks] = useState('');

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!appointmentId.trim()) {
            setError('Please enter an Appointment ID.');
            return;
        }

        if (!diagnosis.trim()) {
            setError('Please enter a diagnosis.');
            return;
        }

        setSubmitting(true);
        try {
            await apiClient(`/reports/${appointmentId}`, {
                method: 'POST',
                body: { diagnosis, tests, remarks }
            });

            setSuccess('Medical report saved successfully.');
            setAppointmentId('');
            setDiagnosis('');
            setTests('');
            setRemarks('');
        } catch (err) {
            setError(err.message || 'Error saving report');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="animate-fade-in max-w-4xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary" style={{ background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Add Medical Report
                </h1>
                <p className="text-muted mt-1">Submit diagnosis and test recommendations for an appointment</p>
            </div>

            {error && <div className="glass-card mb-6 p-4 border-l-4 border-danger text-danger bg-danger/5">{error}</div>}
            {success && <div className="glass-card mb-6 p-4 border-l-4 border-success text-success bg-success/5">{success}</div>}

            <div className="glass-panel w-full">
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Appointment ID Section */}
                    <div className="glass-card bg-black/10 border-white/5">
                        <label className="form-label block mb-2 text-sm text-white/80">Appointment ID *</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search size={16} className="text-muted" />
                            </div>
                            <input
                                type="number"
                                className="bg-transparent border border-white/20 text-white outline-none rounded-lg p-2.5 pl-10 w-full focus:border-success/50"
                                placeholder="E.g., 6"
                                value={appointmentId}
                                onChange={(e) => setAppointmentId(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="form-label block mb-2 text-sm text-white/80">Diagnosis *</label>
                            <input
                                type="text"
                                className="bg-transparent border border-white/20 text-white outline-none rounded-lg p-2.5 w-full focus:border-success/50"
                                value={diagnosis}
                                onChange={(e) => setDiagnosis(e.target.value)}
                                required
                                placeholder="e.g. viral fe"
                            />
                        </div>

                        <div>
                            <label className="form-label block mb-2 text-sm text-white/80">Test recommended (optional)</label>
                            <input
                                type="text"
                                className="bg-transparent border border-white/20 text-white outline-none rounded-lg p-2.5 w-full focus:border-success/50"
                                value={tests}
                                onChange={(e) => setTests(e.target.value)}
                                placeholder="e.g. Blood Test"
                            />
                        </div>

                        <div>
                            <label className="form-label block mb-2 text-sm text-white/80">Remarks (optional)</label>
                            <textarea
                                className="form-textarea min-h-[100px] bg-black/10 border-white/20 focus:border-success/50 text-sm py-2 px-3 leading-relaxed"
                                value={remarks}
                                onChange={(e) => setRemarks(e.target.value)}
                                placeholder="e.g. Rest for 3 days"
                            />
                        </div>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                        <button type="submit" disabled={submitting} className="btn btn-success px-8">
                            {submitting ? 'Saving...' : 'Save Report'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DoctorReport;
