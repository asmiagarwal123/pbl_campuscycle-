import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import SmartSellWizard from '../components/SmartSellWizard';
import CartDrawer from '../components/CartDrawer';

const StudentDashboard = () => {
    const { user, items } = useAppContext();
    const navigate = useNavigate();
    const [isSellWizardOpen, setIsSellWizardOpen] = useState(false);
    const [wizardPath, setWizardPath] = useState(null); // 'flash', 'thrift', 'donate'
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cart, setCart] = useState([]);

    const addToCart = (item) => {
        if (cart.find(i => i.id === item.id)) {
            alert('Item already in bag.');
            return;
        }
        setCart(prev => [...prev, item]);
        setIsCartOpen(true);
    };

    const openWizard = (path) => {
        setWizardPath(path);
        setIsSellWizardOpen(true);
    };

    const activeItems = items.filter(item => item.status === 'ACTIVE');
    const flashItems = activeItems.filter(item => item.type === 'flash');
    const thriftItems = activeItems.filter(item => item.type === 'thrift');

    const calculateTimeLeft = (deadline) => {
        const diff = new Date(deadline) - new Date();
        if (diff <= 0) return 'Expired';
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        return `${hours}h ${mins}m left`;
    };

    return (
        <div className="student-dashboard animate-fade-in" style={{ padding: '0 40px 100px' }}>
            {/* Header / Impact Hub */}
            <div style={{ padding: '48px 0', borderBottom: '1px solid #f2f2f7', marginBottom: '48px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
                    <div>
                        <h1 style={{ fontSize: '3rem', fontWeight: '800', letterSpacing: '-0.05em', marginBottom: '8px' }}>
                            Welcome back, <span style={{ color: '#0071e3' }}>{user?.name?.split(' ')[0]}</span>
                        </h1>
                        <p style={{ color: '#86868b', fontSize: '1.2rem' }}>You've saved {user?.co2Saved}kg of CO2 this semester. Amazing.</p>
                    </div>
                    <div onClick={() => setIsCartOpen(true)} className="apple-card hover-lift" style={{
                        padding: '16px 28px', borderRadius: '40px', cursor: 'pointer', display: 'flex', gap: '12px', alignItems: 'center',
                        background: 'black', color: 'white'
                    }}>
                        <span style={{ fontSize: '1.4rem' }}>🛒</span>
                        <span style={{ fontWeight: '800', fontSize: '1.1rem' }}>My Bag ({cart.length})</span>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                    <div className="apple-card hover-lift" style={{ padding: '32px', background: '#f0fdf4', border: 'none' }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#10b981', marginBottom: '16px' }}>PLANET IMPACT</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#166534' }}>{user?.co2Saved}kg CO₂</div>
                        <div style={{ height: '6px', background: 'rgba(22, 101, 52, 0.1)', borderRadius: '3px', margin: '20px 0' }}>
                            <div style={{ width: '75%', height: '100%', background: '#10b981', borderRadius: '3px' }}></div>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: '#166534', fontWeight: '600' }}>Equivalent to 4 campus trees planted</p>
                    </div>

                    <div className="apple-card hover-lift" style={{ padding: '32px', background: '#fff7ed', border: 'none' }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#f97316', marginBottom: '16px' }}>KARMA WALLET</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#9a3412' }}>₵{user?.karmaCoins}</div>
                        <button className="btn-apple" onClick={() => navigate('/redeem')} style={{ marginTop: '20px', background: '#f97316', padding: '10px 20px', fontSize: '0.9rem' }}>Redeem Coins</button>
                    </div>

                    <div className="apple-card hover-lift" style={{ padding: '32px', background: '#eef2ff', border: 'none' }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#6366f1', marginBottom: '16px' }}>CAMPUS RANK</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#3730a3' }}>Top 1%</div>
                        <p style={{ marginTop: '20px', fontWeight: '700', color: '#3730a3' }}>Eco-Champion Elite Tier</p>
                    </div>
                </div>
            </div>

            {/* Quick Actions Card Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '80px' }}>
                <div onClick={() => openWizard('thrift')} className="apple-card hover-lift" style={{ padding: '40px', background: '#1d1d1f', color: 'white', textAlign: 'center', cursor: 'pointer' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🛍️</div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Bazaar Thrift</h3>
                    <p style={{ opacity: 0.6, marginTop: '8px' }}>List your item for sale in the peer-to-peer bazaar.</p>
                </div>
                <div onClick={() => openWizard('flash')} className="apple-card hover-lift" style={{ padding: '40px', background: '#0071e3', color: 'white', textAlign: 'center', cursor: 'pointer' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>⚡</div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Flash Return</h3>
                    <p style={{ opacity: 0.8, marginTop: '8px' }}>Recover cash instantly for items under ₹5,000.</p>
                </div>
                <div onClick={() => openWizard('donate')} className="apple-card hover-lift" style={{ padding: '40px', background: '#10b981', color: 'white', textAlign: 'center', cursor: 'pointer' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🤝</div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Donate / Karma</h3>
                    <p style={{ opacity: 0.8, marginTop: '8px' }}>Give directly to NGO missions for Karma Coins.</p>
                </div>
            </div>

            {/* SECTION 1: FLASH RETURNS (Fixed Grid Layout) */}
            <div style={{ marginBottom: '80px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
                    <div style={{ background: '#ff3b30', color: 'white', padding: '12px', borderRadius: '12px', fontSize: '1.5rem' }}>⚡</div>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', margin: 0 }}>Flash Deals.</h2>
                        <p style={{ color: '#86868b', fontSize: '1.1rem' }}>High-urgency items departing campus soon. Verified by Admin.</p>
                    </div>
                </div>

                {flashItems.length === 0 ? (
                    <div className="apple-card" style={{ padding: '60px', textAlign: 'center', opacity: 0.6, background: '#fff5f5' }}>
                        <p>No active flash deals right now. Check back later!</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
                        {flashItems.map(item => (
                            <div key={item.id} className="market-card apple-card" style={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                                {/* Locked Image Container */}
                                <div style={{ width: '100%', height: '240px', position: 'relative' }}>
                                    <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <div style={{ position: 'absolute', bottom: '12px', left: '12px' }}>
                                        <div style={{ background: '#ff3b30', color: 'white', padding: '4px 10px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700' }}>
                                            ⏱️ {calculateTimeLeft(item.returnDeadline)}
                                        </div>
                                    </div>
                                    <div style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'rgba(255,255,255,0.9)', padding: '4px 10px', borderRadius: '8px', fontWeight: '800' }}>
                                        ₹{item.price.toLocaleString()}
                                    </div>
                                </div>
                                {/* Content Container aligned perfectly */}
                                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <h3 style={{ margin: '0 0 8px 0', fontSize: '1.2rem', fontWeight: '800' }}>{item.title}</h3>
                                    <p style={{ fontSize: '0.85rem', color: '#86868b', marginBottom: '20px' }}>Admin Verified Receipt ✓</p>

                                    {/* Auto-margin pushes the button to the absolute bottom */}
                                    <div style={{ marginTop: 'auto' }}>
                                        <button className="btn-apple" onClick={() => addToCart(item)} style={{ width: '100%', padding: '16px', fontWeight: '800', background: '#ff3b30' }}>
                                            Snag Deal
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* SECTION 2: BAZAAR THRIFT (Fixed Grid Layout) */}
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
                    <div style={{ background: '#0071e3', color: 'white', padding: '12px', borderRadius: '12px', fontSize: '1.5rem' }}>🛍️</div>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', margin: 0 }}>Bazaar Thrift.</h2>
                        <p style={{ color: '#86868b', fontSize: '1.1rem' }}>Standard peer-to-peer marketplace items.</p>
                    </div>
                </div>

                {thriftItems.length === 0 ? (
                    <div className="apple-card" style={{ padding: '60px', textAlign: 'center', opacity: 0.6 }}>
                        <p>Marketplace is quiet. List something to see it here!</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
                        {thriftItems.map(item => (
                            <div key={item.id} className="market-card apple-card" style={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                                {/* Locked Image Container */}
                                <div style={{ width: '100%', height: '240px', position: 'relative' }}>
                                    <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <div style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'rgba(255,255,255,0.9)', padding: '4px 10px', borderRadius: '8px', fontWeight: '800' }}>
                                        ₹{item.price.toLocaleString()}
                                    </div>
                                </div>
                                {/* Content Container aligned perfectly */}
                                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <h3 style={{ margin: '0 0 8px 0', fontSize: '1.2rem', fontWeight: '800' }}>{item.title}</h3>
                                    <p style={{ fontSize: '0.85rem', color: '#86868b', marginBottom: '20px' }}>Condition: {item.condition}</p>

                                    {/* Auto-margin pushes the button to the absolute bottom */}
                                    <div style={{ marginTop: 'auto' }}>
                                        <button className="btn-apple" onClick={() => addToCart(item)} style={{ width: '100%', padding: '16px', fontWeight: '800' }}>
                                            Add to Bag
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {isSellWizardOpen && <SmartSellWizard initialPath={wizardPath} onClose={() => setIsSellWizardOpen(false)} />}
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cart={cart} setCart={setCart} />
        </div>
    );
};

export default StudentDashboard;