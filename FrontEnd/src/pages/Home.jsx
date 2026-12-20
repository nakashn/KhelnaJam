import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function Home() {
    const [stats, setStats] = useState({
        grounds: '...',
        players: '...',
        bookings: '...',
    });

    const [searchQuery, setSearchQuery] = useState('');
    const [statsLoading, setStatsLoading] = useState(true);
    const [statsError, setStatsError] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await axiosClient.get('/public/stats');

                setStats(res.data);
                setStatsError(false);
            } catch (err) {
                console.error('Could not fetch platform statistics:', err);
                setStatsError(true);
            } finally {
                setStatsLoading(false);
            }
        };

        fetchStats();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();

        const query = searchQuery.trim();

        if (query) {
            const params = new URLSearchParams({ search: query });
            navigate(`/venues?${params.toString()}`);
        } else {
            navigate('/venues');
        }
    };

    const getStatValue = (value) => {
        if (statsLoading) return '...';
        if (statsError || value == null) return '—';

        return value;
    };

    return (
        <main className="view">

            {/* Hero Section */}
            <section className="hero" aria-labelledby="hero-title">

            <div className="pitch-pattern" aria-hidden="true"></div>

            <div className="hero-logo">
                <img
                    src="/logokj.jpeg"
                    alt="Khelna Jam Logo"
                    className="logo-image"
                />
            
        </div>

    <h1 id="hero-title">Book. Play. Dominate.</h1>

                <p>
                    Nepal's multi-sport platform. Find premium grounds,
                    join open matches, and track every goal you score.
                </p>

                <form
                    className="search-bar"
                    onSubmit={handleSearch}
                    role="search"
                    aria-label="Find sports venues"
                >
                    <input
                        type="search"
                        name="search"
                        placeholder="Search by area or venue name..."
                        aria-label="Search by area or venue name"
                        autoComplete="off"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    <button type="submit" className="btn btn-primary">
                        Find Grounds
                    </button>
                </form>

                <div
                    className="stats-row"
                    aria-label="Platform statistics"
                    aria-live="polite"
                    aria-busy={statsLoading}
                >
                    <div className="stat-item">
                        <span className="stat-num">
                            {getStatValue(stats.grounds)}
                        </span>
                        <span className="stat-label">Active Grounds</span>
                    </div>

                    <div className="stat-item">
                        <span className="stat-num">
                            {getStatValue(stats.players)}
                        </span>
                        <span className="stat-label">Registered Players</span>
                    </div>

                    <div className="stat-item">
                        <span className="stat-num">
                            {getStatValue(stats.bookings)}
                        </span>
                        <span className="stat-label">Bookings Made</span>
                    </div>
                </div>

                {statsError && (
                    <p className="stats-error" role="status">
                        Platform statistics are currently unavailable.
                    </p>
                )}

            </section>

            {/* Premium Venues Section */}
            <section
                className="venues-section"
                aria-labelledby="venues-title"
            >
                <header className="section-header">
                    <h2 id="venues-title">Premium Venues</h2>
                    <p>
                        Real-time availability across the best facilities in Nepal.
                    </p>
                </header>

                <div className="venue-grid">

                    <Link
                        to="/venue/1"
                        className="venue-card"
                        aria-label="SportZone Arena, Futsal and Basketball, Kathmandu"
                    >
                        <div className="venue-img">
                            <div className="venue-tags">
                                <span className="tag">Futsal</span>
                                <span className="tag">Basketball</span>
                            </div>
                        </div>

                        <div className="venue-content">
                            <h3>SportZone Arena</h3>
                            <p>12 Stadium Road, Kathmandu</p>

                            <div className="venue-meta">
                                <span
                                    className="rating"
                                    aria-label="Rated 4.8 out of 5"
                                >
                                    ★ 4.8
                                </span>
                                <span>From NPR 1,500/hr</span>
                            </div>
                        </div>
                    </Link>

                    <Link
                        to="/venue/2"
                        className="venue-card"
                        aria-label="AquaFit Centre, Cricket and Tennis, Pokhara"
                    >
                        <div className="venue-img">
                            <div className="venue-tags">
                                <span className="tag">Cricket</span>
                                <span className="tag">Tennis</span>
                            </div>
                        </div>

                        <div className="venue-content">
                            <h3>AquaFit Centre</h3>
                            <p>88 Lakeside, Pokhara</p>

                            <div className="venue-meta">
                                <span
                                    className="rating"
                                    aria-label="Rated 4.6 out of 5"
                                >
                                    ★ 4.6
                                </span>
                                <span>From NPR 1,200/hr</span>
                            </div>
                        </div>
                    </Link>

                    <Link
                        to="/venue/3"
                        className="venue-card"
                        aria-label="Ace Tennis Club, Futsal, Lalitpur"
                    >
                        <div className="venue-img">
                            <div className="venue-tags">
                                <span className="tag">Futsal</span>
                            </div>
                        </div>

                        <div className="venue-content">
                            <h3>Ace Tennis Club</h3>
                            <p>45 Green Park Lane, Lalitpur</p>

                            <div className="venue-meta">
                                <span
                                    className="rating"
                                    aria-label="Rated 4.9 out of 5"
                                >
                                    ★ 4.9
                                </span>
                                <span>From NPR 2,000/hr</span>
                            </div>
                        </div>
                    </Link>

                </div>
            </section>

            {/* Features Section */}
            <section
                className="features-section"
                aria-labelledby="features-title"
            >
                <header className="section-header">
                    <h2 id="features-title">
                        Everything you need to play
                    </h2>
                    <p>
                        From booking to match results, Khelna Jam handles
                        every part of your sports experience.
                    </p>
                </header>

                <div className="features-grid">

                    <article className="feature-item">
                        <div className="feature-icon" aria-hidden="true">
                            🔍
                        </div>
                        <h3>Find &amp; Book</h3>
                        <p>
                            Discover premium grounds near you and book
                            instantly with real-time availability.
                        </p>
                    </article>

                    <article className="feature-item">
                        <div className="feature-icon" aria-hidden="true">
                            👥
                        </div>
                        <h3>Team Up</h3>
                        <p>
                            Create or join teams, invite players, and
                            manage your squad seamlessly.
                        </p>
                    </article>

                    <article className="feature-item">
                        <div className="feature-icon" aria-hidden="true">
                            🏆
                        </div>
                        <h3>Open Matches</h3>
                        <p>
                            Join open matches, compete with others,
                            and track your results and stats.
                        </p>
                    </article>

                    <article className="feature-item">
                        <div className="feature-icon" aria-hidden="true">
                            📈
                        </div>
                        <h3>Live Stats</h3>
                        <p>
                            Track goals, assists, wins, and your
                            complete match history over time.
                        </p>
                    </article>

                    <article className="feature-item">
                        <div className="feature-icon" aria-hidden="true">
                            🛡️
                        </div>
                        <h3>Secure Payments</h3>
                        <p>
                            Multiple payment methods with instant
                            booking confirmation and secure verification.
                        </p>
                    </article>

                    <article className="feature-item">
                        <div className="feature-icon" aria-hidden="true">
                            📅
                        </div>
                        <h3>Smart Scheduling</h3>
                        <p>
                            Visual slot picker with real-time availability
                            and dynamic peak pricing.
                        </p>
                    </article>

                </div>
            </section>

        </main>
    );
}
