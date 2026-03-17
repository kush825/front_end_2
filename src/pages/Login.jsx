import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../api/client';
import { User, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { token, user } = await apiClient('/auth/login', {
                method: 'POST',
                body: { email, password }
            });

            login(user, token);

            // Navigate to correct dashboard based on role
            switch (user.role) {
                case 'admin':
                    navigate('/admin');
                    break;
                case 'receptionist':
                    navigate('/receptionist');
                    break;
                case 'doctor':
                    navigate('/doctor');
                    break;
                case 'patient':
                    navigate('/patient');
                    break;
                default:
                    navigate('/');
            }
        } catch (err) {
            setError(err.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-container items-center justify-center relative">
            <div className="bg-orb bg-orb-1"></div>
            <div className="bg-orb bg-orb-2"></div>

            <div className="glass-panel max-w-md w-full animate-fade-in" style={{ maxWidth: '450px' }}>
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-primary/30 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-primary" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary" style={{ background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Clinic Management System
                    </h1>
                    <p className="text-muted mt-2 text-sm">Sign in to access your portal</p>
                </div>

                {error && (
                    <div className="glass-card mb-6 p-4 border-l-4 border-danger" style={{ borderLeftColor: 'var(--danger)', background: 'rgba(239, 68, 68, 0.1)' }}>
                        <p className="text-danger text-sm font-medium">{error}</p>
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <div className="form-group relative">
                        <label className="form-label" htmlFor="email">Email Address</label>
                        <div className="relative flex items-center">
                            <User className="absolute left-3 text-muted w-5 h-5 pointer-events-none" />
                            <input
                                id="email"
                                type="email"
                                className="form-input !pl-10"
                                placeholder="enrollment@darshan.ac.in"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group relative mt-4">
                        <label className="form-label" htmlFor="password">Password</label>
                        <div className="relative flex items-center">
                            <Lock className="absolute left-3 text-muted w-5 h-5 pointer-events-none" />
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                className="form-input !pl-10 !pr-10"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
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

                    <button
                        type="submit"
                        className="btn btn-primary w-full mt-8 py-3 text-md flex justify-center items-center gap-2"
                        disabled={loading}
                    >
                        {loading ? <div className="loader w-5 h-5 border-2"></div> : (
                            <>
                                Sign In <ArrowRight className="w-4 h-4" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-6 text-center text-xs text-muted">
                    <p>This is a secure system.</p>
                    <p className="mt-1">Credentials must be provided by your clinic admin.</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
