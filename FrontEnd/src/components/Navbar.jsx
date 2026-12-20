
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout, loading } = useAuth();
    const navigate = useNavigate();
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);

    const handleLogout = async () => {
        if (isLoggingOut) return;

        try {
            setIsLoggingOut(true);
            await logout();
            navigate('/');
        } catch (err) {
            console.error('Logout failed:', err);
        } finally {
            setIsLoggingOut(false);
        }
    };

    const dashboardPath = user?.role
        ? `/${user.role.toLowerCase()}`
        : '/';

    return (
        <nav aria-label="Main navigation">

            {/* Khelna Jam Logo */}
            <Link to="/" className="logo" aria-label="Khelna Jam home">
                <img
                    src="/logokj.jpeg"
                    alt="Khelna Jam Logo"
                    className="navbar-logo"
                />
                <span>Khelna Jam</span>
            </Link>

            {/* Navigation Links */}
            <div className="nav-links">

                <Link to="/">Grounds</Link>

                {loading ? null : user ? (
                    <>
                        <Link
                            to={dashboardPath}
                            className="btn btn-outline"
                        >
                            Dashboard
                        </Link>

                        <div className="account-menu">
                            <button
                                type="button"
                                className="account-trigger"
                                aria-label="Open account menu"
                                aria-expanded={accountOpen}
                                onClick={() => setAccountOpen(open => !open)}
                            >
                                <span className="account-avatar" aria-hidden="true">
                                    {user.avatarUrl
                                        ? <img src={user.avatarUrl} alt="" />
                                        : (user.name || user.role || '?').charAt(0).toUpperCase()}
                                </span>
                                <span className="account-name">{user.name || 'Account'}</span>
                                <span className="account-chevron" aria-hidden="true">▾</span>
                            </button>
                            {accountOpen && (
                                <div className="account-dropdown">
                                    <div className="account-summary">
                                        <strong>{user.name || 'Account'}</strong>
                                        <span>{user.role}</span>
                                    </div>
                                    <Link to="/profile" onClick={() => setAccountOpen(false)}>Profile settings</Link>
                                    <button
                                        type="button"
                                        onClick={() => { setAccountOpen(false); handleLogout(); }}
                                        disabled={isLoggingOut}
                                    >
                                        {isLoggingOut ? 'Logging out...' : 'Log Out'}
                                    </button>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <>
                        <Link to="/login">Log In</Link>

                        <Link
                            to="/register"
                            className="btn btn-primary"
                        >
                            Sign Up
                        </Link>
                    </>
                )}

            </div>
        </nav>
    );
}
