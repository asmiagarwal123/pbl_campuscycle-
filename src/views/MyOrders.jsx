import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import ReturnIntercept from '../components/ReturnIntercept';

const MyOrders = ({ onReturnConfirm, showToast }) => {
    const { myOrders } = useAppContext();
    const [selectedOrder, setSelectedOrder] = useState(null);

    const handleReturnClick = (order) => {
        setSelectedOrder(order);
    };

    return (
        <div className="animate-fade-in" style={{ padding: '20px' }}>
            <div className="apple-card" style={{
                background: 'linear-gradient(135deg, #0071e3, #42a5f5)',
                color: 'white',
                marginBottom: '32px',
                padding: '32px',
                borderRadius: '24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{ maxWidth: '70%' }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '8px' }}>Stop! Don't wait 5 days.</h2>
                    <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>
                        Drop your returns at any <strong>Logistics Node</strong> for an <strong>Instant Refund + 50 Karma Coins!</strong>
                    </p>
                </div>
                <div style={{ fontSize: '4rem' }}>🛒⚡</div>
            </div>

            <h1 className="sub-title">My Orders</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '100px' }}>
                {myOrders.map(order => (
                    <div key={order.id} className="apple-card" style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                        <img src={order.image} alt={order.name} style={{ width: '60px', height: '60px', borderRadius: '12px', objectFit: 'cover' }} />
                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '1rem', marginBottom: '4px' }}>{order.name}</h3>
                            <p style={{ color: '#86868b', fontSize: '0.8rem' }}>Ordered: {order.date} • ₹{order.price}</p>
                            <div style={{ marginTop: '8px' }}>
                                <span className="role-badge" style={{
                                    background: order.status.includes('Instant') ? '#f0fdf4' : '#f5f5f7',
                                    color: order.status.includes('Instant') ? '#15803d' : '#86868b'
                                }}>
                                    {order.status}
                                </span>
                            </div>
                        </div>
                        {!order.status.includes('Refund') && !order.status.includes('Returning') && (
                            <button
                                className="btn-apple"
                                style={{ background: '#f5f5f7', color: '#ff3b30', fontSize: '0.8rem', padding: '8px 16px' }}
                                onClick={() => handleReturnClick(order)}
                            >
                                Instant Return
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {selectedOrder && (
                <ReturnIntercept
                    order={selectedOrder}
                    onCancel={() => setSelectedOrder(null)}
                    onConfirm={onReturnConfirm}
                />
            )}
        </div>
    );
};

export default MyOrders;
