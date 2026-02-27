import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import SwipeDeck from '../components/SwipeDeck';

const ZoneB = ({ viewMode, onBuy }) => {
    const { items, user } = useAppContext();

    // Filter items for general bazaar grid
    const thriftItems = items.filter(i => i.zone === 'B');

    // Filter specifically for the clothing swipe deck
    const clothingItems = items.filter(i => i.zone === 'B' && i.category === 'Clothing' && i.status === 'available');

    const handleLike = (item) => {
        onBuy(item);
    };

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="section-title" style={{ marginBottom: '8px' }}>Thrift Bazaar</h1>
                    <p style={{ color: '#86868b' }}>Trade gadgets and gear with peer-to-peer coins.</p>
                </div>
                <div className="apple-card" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: 'none', border: '1px solid #f5f5f7' }}>
                    <span style={{ fontSize: '1.2rem' }}>🪙</span>
                    <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>{user.walletCoins}</span>
                </div>
            </header>

            {/* Fix 3: Handle Swipe Mode vs Grid Mode */}
            {viewMode === 'swipe' ? (
                <div style={{ height: '70vh', position: 'relative' }}>
                    <SwipeDeck
                        items={clothingItems}
                        onLike={handleLike}
                        onClose={() => { }}
                    />
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '32px' }}>
                    {thriftItems.map(item => (
                        <div key={item.id} className="apple-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ height: '200px', overflow: 'hidden' }}>
                                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ padding: '24px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                    <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{item.name}</h3>
                                    <span className="role-badge" style={{ fontSize: '0.6rem', background: '#dcfce7', color: '#15803d', fontWeight: '800' }}>PRE-LOVED</span>
                                </div>
                                <p style={{ color: '#86868b', fontSize: '0.9rem', marginBottom: '16px', height: '40px', overflow: 'hidden' }}>{item.description}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)' }}>🪙 {item.priceCoins}</span>
                                    <button
                                        className="btn-apple"
                                        style={{ padding: '8px 16px', fontSize: '0.9rem' }}
                                        onClick={() => onBuy(item)}
                                    >
                                        Buy
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <section style={{ marginTop: '60px' }}>
                <h2 className="sub-title">Active Swap Offers</h2>
                <div className="apple-card" style={{ borderLeft: '6px solid var(--primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                        <span style={{ fontSize: '2.5rem' }}>💬</span>
                        <div>
                            <p style={{ fontWeight: '600' }}>Masked Chat: Buyer #402</p>
                            <p style={{ fontSize: '0.9rem', color: '#86868b' }}>"Hey, would you swap your Keychron for my iPad Pro pencil?"</p>
                        </div>
                    </div>
                    <button className="btn-apple" style={{ background: '#f5f5f7', color: 'var(--primary)' }}>Continue Negotiation</button>
                </div>
            </section>
        </div>
    );
};

export default ZoneB;
