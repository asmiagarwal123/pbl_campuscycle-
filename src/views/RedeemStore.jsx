import React from 'react';
import { useAppContext } from '../context/AppContext';

const RedeemStore = ({ onRedeem }) => {
    const { user } = useAppContext();

    const rewards = [
        { id: 1, name: 'Free Oat Milk Latte', price: 50, category: 'Beverages', icon: '☕', vendor: 'Blue Tokai' },
        { id: 2, name: 'Eco-Cycling Jersey', price: 200, category: 'Apparel', icon: '👕', vendor: 'Main Sports' },
        { id: 3, name: 'Sustainable Stationery', price: 30, category: 'Stationery', icon: '📓', vendor: 'Library' },
        { id: 4, name: '10% Off Campus Meal', price: 15, category: 'Dining', icon: '🍕', vendor: 'Food Court' },
    ];

    return (
        <div className="animate-fade-in" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <h1 className="section-title" style={{ margin: 0 }}>Redeem Store</h1>
                <div className="apple-card" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: 'none', border: '1px solid #eee' }}>
                    <span style={{ fontSize: '1.2rem' }}>₵</span>
                    <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>{user.walletCoins}</span>
                </div>
            </div>

            <div className="info-box" style={{ background: '#fff9db', padding: '16px', borderRadius: '12px', marginBottom: '32px', border: '1px solid #fff3bf' }}>
                <p style={{ fontSize: '0.9rem', color: '#856404', margin: 0 }}>
                    ⚠️ {user.walletCoins > 50 ? '50' : user.walletCoins} Coins expiring in 3 days. Use them soon!
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
                {rewards.map(reward => (
                    <div key={reward.id} className="apple-card" style={{ padding: '24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <span style={{ fontSize: '3rem', marginBottom: '16px' }}>{reward.icon}</span>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{reward.name}</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>{reward.vendor}</p>
                        <button
                            className="btn-apple"
                            style={{ width: '100%', padding: '12px' }}
                            onClick={() => onRedeem(reward)}
                            disabled={user.walletCoins < reward.price}
                        >
                            ₵ {reward.price}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RedeemStore;
