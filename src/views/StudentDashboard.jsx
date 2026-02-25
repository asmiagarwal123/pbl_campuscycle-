import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import SmartSellWizard from '../components/SmartSellWizard';

const StudentDashboard = ({ showOtp, activePass, setActivePass, setActiveTab }) => {
    const { user } = useAppContext();
    const [isSellWizardOpen, setIsSellWizardOpen] = useState(false);

    // Stats and Zones data
    const stats = [
        { id: 1, label: 'CO2 Saved', value: `${user.co2Saved} kg`, icon: '🌿', color: '#f0fdf4' },
        { id: 2, label: 'Money Saved', value: `₹ ${user.recoveredMoney.toLocaleString()}`, icon: '💰', color: '#fffbeb' },
        { id: 3, label: 'Campus Rank', value: `#${user.campusRank}`, icon: '🏆', color: '#f5f3ff' },
        { id: 4, label: 'Karma Score', value: '450', icon: '✨', color: '#ecfeff' },
    ];

    // Fix 5: Dynamic Pickup Pass View Implementation
    if (showOtp) {
        return (
            <div className="animate-fade-in" style={{ padding: '24px', maxWidth: '600px', margin: '32px auto' }}>
                <header style={{ marginBottom: '32px', textAlign: 'center' }}>
                    <h1 className="section-title">My Pickup Pass</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Show this code at the logistics hub to complete the handover.</p>
                </header>

                {activePass ? (
                    <div className="apple-card" style={{
                        textAlign: 'center',
                        padding: '48px',
                        background: 'linear-gradient(135deg, #ffffff 0%, #f5f3ff 100%)',
                        border: '2px solid #ddd6fe',
                        borderRadius: '32px'
                    }}>
                        <div style={{ fontSize: '1rem', color: '#5b21b6', fontWeight: '700', marginBottom: '24px', letterSpacing: '1px' }}>
                            SECURE ACCESS PIN
                        </div>
                        <div style={{
                            fontSize: '4.5rem',
                            fontWeight: '800',
                            letterSpacing: '12px',
                            color: 'var(--primary)',
                            background: '#f8fafc',
                            padding: '32px 12px',
                            borderRadius: '24px',
                            marginBottom: '40px',
                            boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.05)',
                            fontFamily: 'monospace'
                        }}>
                            {activePass.pin}
                        </div>

                        <div style={{ textAlign: 'left', background: 'white', padding: '24px', borderRadius: '20px', border: '1px solid #f1f5f9' }}>
                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ fontSize: '0.75rem', fontWeight: '700', color: '#86868b', textTransform: 'uppercase' }}>Item to Handover</label>
                                <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{activePass.item}</div>
                            </div>
                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ fontSize: '0.75rem', fontWeight: '700', color: '#86868b', textTransform: 'uppercase' }}>Pickup Destination</label>
                                <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>📍 {activePass.node}</div>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.75rem', fontWeight: '700', color: '#86868b', textTransform: 'uppercase' }}>Verification Status</label>
                                <div style={{ color: '#10b981', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }}></span>
                                    Ready for NGO Handshake
                                </div>
                            </div>
                        </div>

                        <button
                            className="btn-apple"
                            style={{ background: '#f5f5f7', color: '#ef4444', marginTop: '40px', width: '100%', fontWeight: '600' }}
                            onClick={() => setActivePass(null)}
                        >
                            Cancel Pass & Clear PIN
                        </button>
                    </div>
                ) : (
                    <div className="apple-card" style={{ textAlign: 'center', padding: '80px 40px', borderRadius: '32px' }}>
                        <div style={{ fontSize: '5rem', marginBottom: '32px' }}>🔑</div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '700' }}>No Active Passes</h3>
                        <p style={{ color: '#86868b', marginTop: '16px', marginBottom: '40px', fontSize: '1.1rem' }}>
                            Generate a pickup code by list items in Flash Return or donating through Good Karma wishlists.
                        </p>
                        <button className="btn-apple" style={{ width: '100%' }} onClick={() => setActiveTab('dashboard')}>Go to Dashboard</button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{ padding: '24px 40px' }}>
            {/* HERO BANNER FOR ACTIVE PASS */}
            {activePass && (
                <div className="apple-card animate-fade-in" style={{
                    marginBottom: '40px',
                    padding: '24px 32px',
                    background: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    border: '1px solid #ddd6fe',
                    cursor: 'pointer',
                    borderRadius: '24px'
                }} onClick={() => setActiveTab('otp')}>
                    <div>
                        <h3 style={{ margin: 0, color: '#5b21b6', fontSize: '1.3rem' }}>🔐 Active PIN: {activePass.pin}</h3>
                        <p style={{ margin: '6px 0 0 0', fontSize: '1rem', opacity: 0.8 }}>Handover {activePass.item} at {activePass.node}.</p>
                    </div>
                    <div style={{ background: '#5b21b6', color: 'white', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
                        ❯
                    </div>
                </div>
            )}

            <header style={{ marginBottom: '48px' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>
                    Hello, {user.name} 👋
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Welcome to your CampusCycle hub.</p>
            </header>

            {/* Wallet Pill */}
            <div className="wallet-pill" style={{ margin: '0 0 48px 0', maxWidth: '100%' }}>
                <div className="pill-side">
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.2rem' }}>₹</span>
                        <span className="pill-value">{user.walletCash.toLocaleString()}</span>
                    </div>
                    <button className="pill-btn">Withdraw</button>
                </div>
                <div className="pill-side">
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.2rem' }}>₵</span>
                        <span className="pill-value">{user.walletCoins}</span>
                    </div>
                    <button className="pill-btn" onClick={() => setActiveTab('redeem')}>Redeem</button>
                </div>
            </div>

            {/* Hero Section */}
            <section className="hero-section" style={{ padding: 0, marginBottom: '48px' }}>
                <div className="impact-card" style={{ padding: '40px' }}>
                    <div className="ring-container">
                        <svg viewBox="0 0 36 36" className="circular-chart">
                            <path className="circle-bg"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none" stroke="#eee" strokeWidth="3"
                            />
                            <path className="circle"
                                strokeDasharray={`${(user.co2Saved / 20) * 100}, 100`}
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none" stroke="var(--zone-c)" strokeWidth="3" strokeLinecap="round"
                            />
                            <text x="18" y="20.35" className="percentage"
                                style={{ fontSize: '8px', textAnchor: 'middle', fill: 'var(--text)', fontWeight: '700' }}>
                                {user.co2Saved}kg
                            </text>
                        </svg>
                    </div>
                    <div className="impact-stats">
                        <div className="stat-row">
                            <span className="stat-num">₹{user.recoveredMoney.toLocaleString()}</span>
                            <span className="stat-desc">Cash Recovered</span>
                        </div>
                        <div className="stat-row">
                            <span className="stat-num">#{user.campusRank}</span>
                            <span className="stat-desc">Campus Rank</span>
                        </div>
                        <button className="btn-apple btn-boost" style={{ padding: '12px 24px' }} onClick={() => setActiveTab('zone-c')}>
                            Boost Your Rank
                        </button>
                    </div>
                </div>
            </section>

            {/* Smart Action Grid */}
            <div className="action-grid" style={{ padding: 0 }}>
                <div className="apple-card action-card" onClick={() => setActiveTab('orders')}>
                    <span className="action-icon">📦</span>
                    <span className="action-title">Return an Order</span>
                </div>
                <div className="apple-card action-card" onClick={() => setIsSellWizardOpen(true)}>
                    <span className="action-icon">✨</span>
                    <span className="action-title">Sell / Declutter</span>
                </div>

                <div className="apple-card action-card" onClick={() => setActiveTab('zone-a')}>
                    <span className="action-icon">⚡</span>
                    <span className="action-title">Shop Flash Deals</span>
                </div>
                <div className="apple-card action-card" onClick={() => setActiveTab('zone-b')}>
                    <span className="action-icon">🛍️</span>
                    <span className="action-title">Campus Bazaar</span>
                </div>
            </div>

            <SmartSellWizard
                isOpen={isSellWizardOpen}
                onClose={() => setIsSellWizardOpen(false)}
            />
        </div>
    );
};

export default StudentDashboard;
