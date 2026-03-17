import React, { useState } from 'react';
import { apiClient } from '../../api/client';
import { Pill, PlusSquare, XCircle, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const DoctorPrescription = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialId = queryParams.get('id') || '';

    const [appointmentId, setAppointmentId] = useState(initialId);
    const [medicines, setMedicines] = useState([{ name: '', dosage: '', duration: '' }]);
    const [formNotes, setFormNotes] = useState('');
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

        const validMeds = medicines.filter(m => m.name.trim() !== '');
        if (validMeds.length === 0) {
            setError('Please add at least one medicine.');
            return;
        }

        setSubmitting(true);
        try {
            await apiClient(`/prescriptions/${appointmentId}`, {
                method: 'POST',
                body: { medicines: validMeds, notes: formNotes }
            });

            setSuccess('Prescription saved successfully.');
            // Don't clear ID so they can see what they just submitted if needed, 
            // but the instructions say "one type... do it", so I'll clear it to match clean state.
            setAppointmentId('');
            setMedicines([{ name: '', dosage: '', duration: '' }]);
            setFormNotes('');
        } catch (err) {
            setError(err.message || 'Error saving prescription');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="animate-fade-in max-w-4xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary" style={{ background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Add Prescription
                </h1>
                <p className="text-muted mt-1">Prescribe medicines for a specific appointment</p>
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
                                className="bg-transparent border border-white/20 text-white outline-none rounded-lg p-2.5 pl-10 w-full focus:border-primary/50"
                                placeholder="E.g., 188"
                                value={appointmentId}
                                onChange={(e) => setAppointmentId(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Medicines Section */}
                    <div>
                        <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
                            <Pill className="text-primary" size={20} />
                            Medicines
                        </h3>

                        <div className="space-y-4">
                            {medicines.map((med, index) => (
                                <div key={index} className="glass-card p-4 bg-black/10 border-white/5 relative">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-2">
                                        <div>
                                            <label className="text-xs text-muted mb-1 block">Name *</label>
                                            <input
                                                type="text"
                                                placeholder="e.g. Paracetamol"
                                                className="bg-transparent border border-white/20 text-white outline-none rounded-lg p-2.5 w-full focus:border-primary/50 text-sm"
                                                value={med.name}
                                                onChange={e => {
                                                    const newMeds = [...medicines]; newMeds[index].name = e.target.value; setMedicines(newMeds);
                                                }}
                                                required={index === 0}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs text-muted mb-1 block">Dosage *</label>
                                            <input
                                                type="text"
                                                placeholder="e.g. 500mg"
                                                className="bg-transparent border border-white/20 text-white outline-none rounded-lg p-2.5 w-full focus:border-primary/50 text-sm"
                                                value={med.dosage}
                                                onChange={e => {
                                                    const newMeds = [...medicines]; newMeds[index].dosage = e.target.value; setMedicines(newMeds);
                                                }}
                                                required={index === 0 || med.name.length > 0}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs text-muted mb-1 block">Duration *</label>
                                            <input
                                                type="text"
                                                placeholder="e.g. 5 days"
                                                className="bg-transparent border border-white/20 text-white outline-none rounded-lg p-2.5 w-full focus:border-primary/50 text-sm"
                                                value={med.duration}
                                                onChange={e => {
                                                    const newMeds = [...medicines]; newMeds[index].duration = e.target.value; setMedicines(newMeds);
                                                }}
                                                required={index === 0 || med.name.length > 0}
                                            />
                                        </div>
                                    </div>

                                    {medicines.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => setMedicines(medicines.filter((_, i) => i !== index))}
                                            className="absolute top-4 right-4 p-1.5 bg-danger/10 text-danger rounded hover:bg-danger hover:text-white transition-colors text-xs flex items-center gap-1"
                                        >
                                            <XCircle size={14} /> Remove
                                        </button>
                                    )}
                                </div>
                            ))}

                            <button
                                type="button"
                                onClick={() => setMedicines([...medicines, { name: '', dosage: '', duration: '' }])}
                                className="btn py-2 px-4 bg-white/5 hover:bg-primary/20 hover:text-primary transition-colors text-sm flex items-center gap-2 border border-white/10"
                            >
                                <PlusSquare size={16} /> Add medicine
                            </button>
                        </div>
                    </div>

                    {/* Notes Section */}
                    <div>
                        <label className="form-label block text-sm text-white/80 mb-2">Notes (optional)</label>
                        <textarea
                            className="form-textarea min-h-[100px] bg-black/10 border-white/20 focus:border-primary/50"
                            value={formNotes}
                            onChange={(e) => setFormNotes(e.target.value)}
                            placeholder="e.g. After food"
                        />
                    </div>

                    <div className="pt-4 border-t border-white/10">
                        <button type="submit" disabled={submitting} className="btn btn-primary px-8">
                            {submitting ? 'Saving...' : 'Save Prescription'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DoctorPrescription;
