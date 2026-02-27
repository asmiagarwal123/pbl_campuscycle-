import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const CartDrawer = ({ isOpen, onClose, cart, setCart }) => {
    const { user, checkout } = useAppContext();
    const [paymentMode, setPaymentMode] = useState('UPI');
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    if (!isOpen) return null;

    const totalCash = cart.filter(i => i.price > 0).reduce((acc, i) => acc + i.price, 0);

    const handlePlaceOrder = async () => {
        setIsCheckingOut(true);

        try {
            // v6.0: Batch checkout generates ONE PIN for the whole bag
            await checkout(cart, paymentMode);
            setCart([]);
            onClose();
            alert('Secure Checkout Complete! One 4-digit PIN generated for your entire bag. View it in My Orders.');
        } catch (e) {
            alert(e?.message || 'Checkout failed');
        } finally {
            setIsCheckingOut(false);
        }
    };

    const removeItem = (id) => {
        setCart(prev => prev.filter(i => i.id !== id));
    };

    return (
        <div className="cart-overlay" onClick={onClose} style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(8px)',
            zIndex: 3000,
            display: 'flex',
            justifyContent: 'flex-end'
        }}>
            <div className="cart-panel animate-slide-in-right" onClick={e => e.stopPropagation()} style={{
                width: '400px',
                height: '100%',
                background: 'white',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '-20px 0 50px rgba(0,0,0,0.1)'
            }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: '800', margin: 0 }}>My Bag.</h2>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#86868b' }}>✕</button>
                </header>

                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {cart.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '100px 0', color: '#86868b' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🛍️</div>
                            <p>Your bag is empty.</p>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} style={{ display: 'flex', gap: '20px', marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid #f5f5f7' }}>
                                <img src={item.image} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '12px' }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <h4 style={{ margin: '0 0 4px 0', fontSize: '1.1rem' }}>{item.title}</h4>
                                        <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: '#ff3b30', cursor: 'pointer', fontSize: '0.8rem' }}>Remove</button>
                                    </div>
                                    <p style={{ margin: 0, color: '#0071e3', fontWeight: '700' }}>
                                        ₹ {item.price.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div style={{ padding: '32px 0 0 0', borderTop: '2px solid #f5f5f7' }}>
                        <div style={{ marginBottom: '32px' }}>
                            <label style={{ fontSize: '0.8rem', fontWeight: '800', color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '16px' }}>
                                Handover Payment Mode
                            </label>
                            <div style={{ display: 'flex', gap: '12px', background: '#f5f5f7', padding: '6px', borderRadius: '12px' }}>
                                <button
                                    onClick={() => setPaymentMode('UPI')}
                                    style={{
                                        flex: 1, padding: '10px', borderRadius: '8px', border: 'none',
                                        background: paymentMode === 'UPI' ? 'white' : 'transparent',
                                        boxShadow: paymentMode === 'UPI' ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                                        fontWeight: '700', cursor: 'pointer'
                                    }}
                                >UPI</button>
                                <button
                                    onClick={() => setPaymentMode('COD')}
                                    style={{
                                        flex: 1, padding: '10px', borderRadius: '8px', border: 'none',
                                        background: paymentMode === 'COD' ? 'white' : 'transparent',
                                        boxShadow: paymentMode === 'COD' ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                                        fontWeight: '700', cursor: 'pointer'
                                    }}
                                >Cash</button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
                            <span style={{ fontSize: '1.2rem', fontWeight: '600' }}>Total</span>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>₹{totalCash.toLocaleString()}</div>
                            </div>
                        </div>

                        <button
                            className="btn-apple"
                            disabled={isCheckingOut}
                            style={{ width: '100%', padding: '20px', fontSize: '1.1rem', background: '#0071e3', color: 'white' }}
                            onClick={handlePlaceOrder}
                        >
                            {isCheckingOut ? 'Securing PIN...' : 'Secure Checkout'}
                        </button>
                    </div>
                )}
            </div>

            <style>{`
                .cart-overlay { animation: fadeIn 0.3s ease; }
                .animate-slide-in-right { animation: slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
                @keyframes slideInRight {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
            `}</style>
        </div>
    );
};

export default CartDrawer;
