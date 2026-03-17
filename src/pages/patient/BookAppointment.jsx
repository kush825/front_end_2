import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../../api/client';
import { Calendar, Clock } from 'lucide-react';

const BookAppointment = () => {
    const navigate = useNavigate();
    const [date, setDate] = useState('');
    const [timeSlot, setTimeSlot] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Generate 15-minute time slots in HH:MM-HH:MM format as required by the backend
    const getAvailableSlots = () => {
        return [
            '09:00-09:15', '09:15-09:30', '09:30-09:45', '09:45-10:00',
            '10:00-10:15', '10:15-10:30', '10:30-10:45', '10:45-11:00',
            '11:00-11:15', '11:15-11:30', '11:30-11:45', '11:45-12:00',
            '14:00-14:15', '14:15-14:30', '14:30-14:45', '14:45-15:00',
            '15:00-15:15', '15:15-15:30', '15:30-15:45', '15:45-16:00'
        ];
    };

    const handleBook = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await apiClient('/appointments', {
                method: 'POST',
                body: { appointmentDate: date, timeSlot }
            });
            navigate('/patient');
        } catch (err) {
            setError(err.message || 'Failed to book appointment.');
        } finally {
            setLoading(false);
        }
    };

    // Get min date string (today) for date input
    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="animate-fade-in max-w-2xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold">Book an Appointment</h1>
                <p className="text-muted mt-1">Select a date and time slot to visit the clinic</p>
            </div>

            <form onSubmit={handleBook} className="glass-panel">
                {error && (
                    <div className="p-3 mb-6 border-l-4 border-danger bg-danger/10 text-danger text-sm font-medium">
                        {error}
                    </div>
                )}

                <div className="form-group relative">
                    <label className="form-label" htmlFor="date">Appointment Date</label>
                    <div className="relative flex items-center">
                        <Calendar className="absolute left-3 text-muted w-5 h-5 pointer-events-none" />
                        <input
                            id="date"
                            type="date"
                            className="form-input !pl-10"
                            min={today}
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="form-group mt-6">
                    <label className="form-label mb-3" htmlFor="timeSlot">Select Time Slot</label>
                    <div className="grid grid-cols-3 gap-3">
                        {getAvailableSlots().map((slot) => (
                            <div
                                key={slot}
                                onClick={() => setTimeSlot(slot)}
                                className={`p-3 rounded-lg border text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-1 text-sm font-medium
                  ${timeSlot === slot
                                        ? 'bg-primary/20 border-primary text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                                        : 'bg-white/5 border-white/10 text-muted hover:bg-white/10 hover:border-white/20'
                                    }
                `}
                            >
                                <Clock size={16} className={timeSlot === slot ? 'text-primary' : 'text-muted'} />
                                {slot}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-8 flex gap-4 pt-6 border-t border-[var(--glass-border)]">
                    <button
                        type="button"
                        onClick={() => navigate('/patient')}
                        className="btn btn-outline flex-1"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary flex-1"
                        disabled={loading || !date || !timeSlot}
                    >
                        {loading ? 'Confirming...' : 'Confirm Appointment'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BookAppointment;
