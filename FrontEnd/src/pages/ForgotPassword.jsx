import { useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError('Enter a valid email address.');
            return;
        }
        setLoading(true);
        try {
            await axiosClient.post('/auth/forgot-password', { email });
            setSent(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong. Try again.');
        } finally {
            setLoading(false);
        }
    };

    if (sent) {
        return (
            <div className="view">
                <div className="auth-container">
                    <div className="auth-header">
                        <h2>Check your email</h2>
                        <p>If an account exists for {email}, a reset link has been sent.</p>
                    </div>
                    <div className="auth-success" role="status">
                        <span aria-hidden="true">✓</span>
                        <span>Link sent. It expires in 15 minutes.</span>
                    </div>
                    <div style={{ marginTop: '24px' }}>
                        <Link to="/login" className="btn btn-primary" style={{ width: '100%' }}>
                            Back to log in
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="view">
            <div className="auth-container">
                <div className="auth-header">
                    <h2>Forgot password?</h2>
                    <p>Enter your email and we'll send you a reset link.</p>
                </div>
                {error && (
                    <div className="error-text" style={{ marginBottom: '16px', textAlign: 'center' }}>
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="fp-email">Email Address</label>
                        <input
                            id="fp-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="player@example.com"
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Sending...' : 'Send reset link'}
                    </button>
                </form>
                <div className="auth-footer">
                    Remember your password? <Link to="/login">Log in</Link>
                </div>
            </div>
        </div>
    );
}