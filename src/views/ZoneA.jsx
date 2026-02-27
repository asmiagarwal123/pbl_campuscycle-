import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const ZoneA = ({ onBuy }) => {
    const { items } = useAppContext();
    const flashItems = items.filter(i => i.zone === 'A' && i.status === 'available');

    const [showSwipeModal, setShowSwipeModal] = useState(false);
    const [isListing, setIsListing] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [scanResult, setScanResult] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const activeSwipeItem = flashItems[currentIndex];

    const handleSwipe = (direction) => {
        if (direction === 'right') {
            setShowSwipeModal(false);
            onBuy(activeSwipeItem);
        } else if (currentIndex < flashItems.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            setShowSwipeModal(false);
            setCurrentIndex(0);
        }
    };

    const handleVerify = () => {
        setAnalyzing(true);
        setScanResult(null);
        setTimeout(() => {
            setAnalyzing(false);
            setScanResult({
                model: 'iPhone 13 Pro',
                condition: 'Open Box - Like New',
                offer: 55000,
                verification: 'Verified Authentic'
            });
        }, 2200);
    };

    if (isListing) {
        return (
            <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
                <header style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button className="btn-apple" style={{ background: '#f5f5f7', color: 'var(--text)', padding: '8px 16px' }} onClick={() => { setIsListing(false); setScanResult(null); }}>← Back</button>
                    <h1 className="section-title" style={{ marginBottom: 0 }}>List Verified Item</h1>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: scanResult ? '1fr 1fr' : '1fr', gap: '40px' }}>
                    <div className="apple-card">
                        <p style={{ marginBottom: '24px', fontSize: '1.1rem', color: '#86868b' }}>
                            Upload purchase documentation for automated condition verification.
                        </p>
                        <div style={{
                            height: '300px',
                            background: '#fbfbfd',
                            border: '2px dashed #d2d2d7',
                            borderRadius: '20px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '16px',
                            marginBottom: '32px',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <span style={{ fontSize: '3rem' }}>📄</span>
                            <span style={{ fontWeight: '500' }}>{analyzing ? 'Analyzing Documentation...' : 'Drag and drop invoice'}</span>
                        </div>
                        {!scanResult && (
                            <button className="btn-apple" style={{ width: '100%' }} onClick={handleVerify} disabled={analyzing}>
                                {analyzing ? 'Verifying...' : 'Initiate Verification'}
                            </button>
                        )}
                    </div>

                    {scanResult && (
                        <div className="apple-card animate-fade-in" style={{ background: 'rgba(240, 253, 244, 0.5)', border: '1px solid #bbf7d0' }}>
                            <div style={{ marginBottom: '24px' }}>
                                <span className="role-badge" style={{ background: '#dcfce7', color: '#166534', marginBottom: '8px', display: 'inline-block' }}>
                                    SYSTEM VERIFIED
                                </span>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>{scanResult.model} Verified</h2>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Condition:</span>
                                    <span style={{ fontWeight: '600' }}>{scanResult.condition}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Market Value:</span>
                                    <span style={{ fontWeight: '600', color: '#0071e3' }}>₹{scanResult.offer}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Status:</span>
                                    <span style={{ fontWeight: '600' }}>{scanResult.verification}</span>
                                </div>
                            </div>

                            <button className="btn-apple" style={{ width: '100%' }} onClick={() => { setIsListing(false); setScanResult(null); }}>
                                Confirm & Publish
                            </button>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
            <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="section-title" style={{ marginBottom: '8px' }}>⚡ Flash Return</h1>
                    <p style={{ color: '#86868b' }}>Authorized high-velocity resale. Items expire in 24 hours.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn-apple" style={{ background: 'linear-gradient(135deg, #0071e3, #00c6ff)' }} onClick={() => setShowSwipeModal(true)}>
                        ✨ Discovery Mode
                    </button>
                    <button className="btn-apple" style={{ background: '#f5f5f7', color: 'var(--text)' }} onClick={() => setIsListing(true)}>
                        List Item
                    </button>
                </div>
            </header>

            {/* Shopping Cart Style List View */}
            <div className="apple-card" style={{ padding: '0', overflow: 'hidden' }}>
                {flashItems.length > 0 ? (
                    flashItems.map((item, idx) => {
                        const hoursLeft = item.expiryTime || 24;
                        const isUrgent = hoursLeft < 3;
                        const displayTime = hoursLeft > 1 ? `${Math.floor(hoursLeft)}h ${Math.round((hoursLeft % 1) * 60)}m` : `${Math.round(hoursLeft * 60)}m`;

                        return (
                            <div key={item.id} style={{
                                display: 'flex',
                                padding: '24px',
                                borderBottom: idx === flashItems.length - 1 ? 'none' : '1px solid #f5f5f7',
                                alignItems: 'center',
                                gap: '24px',
                                background: isUrgent ? 'rgba(254, 226, 226, 0.2)' : 'transparent'
                            }}>
                                <img src={item.image} style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} alt="" />
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                        <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{item.name}</h3>
                                        <span className="role-badge" style={{ fontSize: '0.65rem', background: '#e0f2fe', color: '#0369a1' }}>VERIFIED</span>
                                        {isUrgent && <span className="role-badge" style={{ fontSize: '0.65rem', background: '#fee2e2', color: '#b91c1c' }}>ENDS SOON</span>}
                                    </div>
                                    <p style={{ color: '#86868b', fontSize: '0.9rem', marginBottom: '8px' }}>{item.description}</p>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        fontSize: '0.9rem',
                                        color: '#ef4444',
                                        fontWeight: '800',
                                        background: 'rgba(239, 68, 68, 0.1)',
                                        padding: '4px 12px',
                                        borderRadius: '8px',
                                        width: 'fit-content'
                                    }}>
                                        <span>⏰ EXPIRES IN: {displayTime.toUpperCase()}</span>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right', minWidth: '150px' }}>
                                    <p style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '8px' }}>₹{item.priceRupee.toLocaleString()}</p>
                                    <button className="btn-apple" style={{ padding: '6px 16px', fontSize: '0.85rem' }} onClick={() => onBuy(item)}>
                                        Flash Buy
                                    </button>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div style={{ padding: '80px', textAlign: 'center', color: '#86868b' }}>
                        No items currently available. Try Discovery Mode.
                    </div>
                )}
            </div>

            {/* Tinder-style Discovery Modal */}
            {showSwipeModal && (
                <div className="swipe-overlay" style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', zIndex: 1000 }}>
                    <div style={{ width: '100%', maxWidth: '480px', padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', color: 'white' }}>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '700', letterSpacing: '-0.04em' }}>Flash Discovery</h2>
                            <button style={{ background: 'none', border: 'none', color: 'white', fontSize: '2rem', cursor: 'pointer' }} onClick={() => setShowSwipeModal(false)}>✕</button>
                        </div>

                        {activeSwipeItem ? (
                            <div className="apple-card animate-fade-in" style={{ padding: 0, overflow: 'hidden', background: 'white', borderRadius: '32px' }}>
                                <div style={{ height: '400px', position: 'relative' }}>
                                    <img src={activeSwipeItem.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '32px 24px', color: 'white' }}>
                                        <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '4px' }}>{activeSwipeItem.name}</h3>
                                        <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>{activeSwipeItem.condition}</p>
                                    </div>
                                </div>
                                <div style={{ padding: '32px' }}>
                                    <p style={{ color: '#1d1d1f', marginBottom: '32px', fontSize: '1.1rem', lineHeight: '1.5' }}>{activeSwipeItem.description}</p>
                                    <div style={{ display: 'flex', gap: '20px' }}>
                                        <button className="btn-apple" style={{ flex: 1, background: '#f5f5f7', color: 'var(--text)', fontSize: '1.5rem', padding: '20px' }} onClick={() => handleSwipe('left')}>✕</button>
                                        <button className="btn-apple" style={{ flex: 2, fontSize: '1.5rem', padding: '20px' }} onClick={() => handleSwipe('right')}>Intertested</button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="apple-card" style={{ padding: '60px', textAlign: 'center', background: 'white' }}>
                                <h2>All Caught Up</h2>
                                <p style={{ color: '#86868b', margin: '20px 0 32px' }}>Check back soon for new authorized listings.</p>
                                <button className="btn-apple" onClick={() => { setCurrentIndex(0); setShowSwipeModal(false); }}>Close</button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ZoneA;
