import React from 'react';
import { useAppContext } from '../context/AppContext';

const RedeemStore = () => {
    const { user } = useAppContext();
    const rewards = [
        { id: 1, title: 'Free Coffee at SIT Cafe', cost: 100, icon: '☕', provider: 'SIT Campus Cafe' },
        { id: 2, title: 'Gym Membership (1 Month)', cost: 500, icon: '🏋️', provider: 'Symbiosis Sports Center' },
        { id: 3, title: 'Late Fee Waiver (₹200)', cost: 300, icon: '📚', provider: 'SIT Central Library' },
        { id: 4, title: 'Print Credits (50 Pages)', cost: 150, icon: '🖨️', provider: 'SIT IT Services' }
    ];

    return (
        <div className="animate-fade-in" style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
            <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>Redeem Store.</h1>
                    <p style={{ color: '#86868b', fontSize: '1.2rem' }}>Exchange your hard-earned Karma Coins for rewards.</p>
                </div>
                <div className="apple-card" style={{ padding: '12px 24px', background: '#fff7ed', border: '1px solid #ffedd5', borderRadius: '40px' }}>
                    <span style={{ fontWeight: '800', color: '#c2410c' }}>₵ {user.karmaCoins} Available</span>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {rewards.map(reward => (
                    <div key={reward.id} className="apple-card hover-lift" style={{ padding: '32px', textAlign: 'center' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{reward.icon}</div>
                        <h3 style={{ margin: '0 0 4px 0' }}>{reward.title}</h3>
                        <p style={{ color: '#86868b', fontSize: '0.9rem', marginBottom: '24px' }}>by {reward.provider}</p>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
                            <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#c2410c' }}>₵ {reward.cost}</span>
                        </div>

                        <button
                            className="btn-apple"
                            style={{
                                width: '100%',
                                background: user.karmaCoins >= reward.cost ? '#c2410c' : '#f5f5f7',
                                color: user.karmaCoins >= reward.cost ? 'white' : '#86868b'
                            }}
                            disabled={user.karmaCoins < reward.cost}
                        >
                            {user.karmaCoins >= reward.cost ? 'Redeem Now' : 'Not Enough Coins'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RedeemStore;
