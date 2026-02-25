import React from 'react';
import { useAppContext } from '../context/AppContext';
import ImpactMap from '../components/ImpactMap';

const ZoneC = ({ campaigns, onDonate }) => {
    const { user } = useAppContext();

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="section-title" style={{ marginBottom: '8px' }}>🌱 Good Karma</h1>
                    <p style={{ color: '#86868b' }}>Fulfill NGO needs and earn campus rewards.</p>
                </div>
                <div className="apple-card" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '12px', background: '#e8f5e9', boxShadow: 'none', border: '1px solid #ccebcc' }}>
                    <span style={{ fontSize: '1.2rem' }}>❤️</span>
                    <span style={{ fontWeight: '700', fontSize: '1.1rem', color: '#2e7d32' }}>{user.walletCoins}</span>
                </div>
            </header>

            <ImpactMap partners={campaigns} />

            <h2 className="sub-title" style={{ marginBottom: '24px' }}>Active Wishlists</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                {campaigns.map(wish => (
                    <div key={wish.id} className="apple-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                    <span className="role-badge" style={{ background: wish.type === 'NGO' ? '#e0f2fe' : '#f0fdf4', color: wish.type === 'NGO' ? '#0369a1' : '#15803d' }}>
                                        {wish.type}
                                    </span>
                                    <h4 style={{ color: 'var(--primary)', fontWeight: '600' }}>{wish.ngoName}</h4>
                                </div>
                                <h3 style={{ fontSize: '1.8rem', fontWeight: '700' }}>{wish.category}</h3>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>📍 {wish.address}</p>
                            </div>
                            <span className="role-badge" style={{ background: wish.urgency === 'Critical' ? '#fee2e2' : wish.urgency === 'High' ? '#fff1f2' : '#f0f9ff', color: wish.urgency === 'Critical' ? '#991b1b' : wish.urgency === 'High' ? '#e11d48' : '#0ea5e9' }}>
                                {wish.urgency} Urgency
                            </span>
                        </div>

                        <div style={{ background: '#f5f5f7', padding: '24px', borderRadius: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '12px', fontWeight: '600' }}>
                                <span>Collection Progress</span>
                                <span>{wish.current} / {wish.target} items</span>
                            </div>
                            <div style={{ height: '10px', background: '#d2d2d7', borderRadius: '5px', overflow: 'hidden' }}>
                                <div style={{ width: `${(wish.current / wish.target) * 100}%`, height: '100%', background: 'var(--accent)' }}></div>
                            </div>
                        </div>

                        <button className="btn-apple" style={{ background: 'var(--text)', width: '100%' }} onClick={() => onDonate(wish)}>
                            Donate Now
                        </button>
                    </div>
                ))}

                <div className="apple-card" style={{ background: 'linear-gradient(135deg, #0071e3, #42a5f5)', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '40px' }}>
                    <span style={{ fontSize: '4rem', marginBottom: '16px' }}>🎁</span>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Redeem Your Karma</h3>
                    <p style={{ opacity: 0.9, marginBottom: '24px' }}>You have enough for 5 free coffees or a Swiggy Pro upgrade!</p>
                    <button className="btn-apple" style={{ background: '#fff', color: 'var(--primary)' }}>Open Rewards Store</button>
                </div>
            </div>
        </div>
    );
};

export default ZoneC;
