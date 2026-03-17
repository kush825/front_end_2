import React, { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';
import { UserPlus, User, Search, Eye, EyeOff } from 'lucide-react';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Form state
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'patient' });
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const fetchUsers = async () => {
        try {
            const data = await apiClient('/admin/users');
            setUsers(data);
        } catch (err) {
            setError('Failed to load users.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleCreateUser = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            const newUser = await apiClient('/admin/users', {
                method: 'POST',
                body: formData
            });
            setSuccess(`${formData.name} was created successfully.`);
            setFormData({ name: '', email: '', password: '', role: 'patient' });
            setIsFormOpen(false);
            fetchUsers(); // Refresh list
        } catch (err) {
            setError(err.message || 'Error creating user.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="animate-fade-in relative">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Manage Users</h1>
                    <p className="text-muted text-sm">View and add staff or patients</p>
                </div>
                <button
                    onClick={() => setIsFormOpen(true)}
                    className="btn btn-primary"
                >
                    <UserPlus size={18} /> Add New User
                </button>
            </div>

            {error && (
                <div className="glass-card mb-6 p-4 border-l-4 border-danger" style={{ borderLeftColor: 'var(--danger)' }}>
                    <p className="text-danger text-sm font-medium">{error}</p>
                </div>
            )}

            {success && (
                <div className="glass-card mb-6 p-4 border-l-4 border-success" style={{ borderLeftColor: 'var(--success)' }}>
                    <p className="text-success text-sm font-medium">{success}</p>
                </div>
            )}

            {loading ? (
                <div className="text-center py-12"><div className="loader loader-lg"></div></div>
            ) : (
                <div className="glass-table-container">
                    <table className="glass-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u.id}>
                                    <td className="font-medium flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                            <User size={14} className="text-muted" />
                                        </div>
                                        {u.name}
                                    </td>
                                    <td className="text-muted">{u.email}</td>
                                    <td>
                                        <span className={`badge ${u.role === 'admin' ? 'badge-danger' :
                                            u.role === 'doctor' ? 'badge-primary' :
                                                u.role === 'receptionist' ? 'badge-warning' : 'badge-success'
                                            }`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td>
                                        <span className="badge badge-info">Active</span>
                                    </td>
                                </tr>
                            ))}
                            {users.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="text-center py-8 text-muted">No users found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal / Slide over for creating user */}
            {isFormOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-end" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}>
                    <div className="h-full w-full max-w-md bg-[var(--bg-color)] border-l border-[var(--glass-border)] p-6 shadow-2xl overflow-y-auto animate-fade-in">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">Add New User</h2>
                            <button onClick={() => setIsFormOpen(false)} className="text-muted hover:text-white">&times; Close</button>
                        </div>

                        <form onSubmit={handleCreateUser}>
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    placeholder="John Doe"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Email Address</label>
                                <input
                                    type="email"
                                    className="form-input"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    required
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Temporary Password</label>
                                <div className="relative flex items-center">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="form-input !pr-10"
                                        value={formData.password}
                                        onChange={e => setFormData({ ...formData, password: e.target.value })}
                                        required
                                        minLength={6}
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-3 text-muted hover:text-white transition-colors flex items-center justify-center p-1"
                                        onClick={() => setShowPassword(!showPassword)}
                                        tabIndex="-1"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Assign Role</label>
                                <select
                                    className="form-select"
                                    value={formData.role}
                                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                                >
                                    <option value="patient">Patient</option>
                                    <option value="doctor">Doctor</option>
                                    <option value="receptionist">Receptionist</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>

                            <div className="flex gap-4 mt-8">
                                <button type="button" onClick={() => setIsFormOpen(false)} className="btn btn-outline flex-1">Cancel</button>
                                <button type="submit" disabled={submitting} className="btn btn-primary flex-1">
                                    {submitting ? 'Saving...' : 'Create User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminUsers;
