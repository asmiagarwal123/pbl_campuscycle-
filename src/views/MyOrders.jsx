import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const MyOrders = () => {
    const { orders, items, user } = useAppContext();
    const [now, setNow] = useState(Date.now());

    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 10000); // Update every 10s
        return () => clearInterval(timer);
    }, []);

    // Group orders by Batch PIN for unified display
    const myOrders = orders.filter(o => o.buyerId === user?.id);

    // Create a Map of pins to orders
    const batches = myOrders.reduce((acc, order) => {
        if (!acc[order.pin]) acc[order.pin] = [];
        acc[order.pin].push(order);
        return acc;
    }, {});

    return (
        <div className="animate-fade-in" style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '32px' }}>My Stash.</h1>

            {Object.keys(batches).length === 0 ? (
                <div className="apple-card" style={{ padding: '60px', textAlign: 'center', opacity: 0.6 }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📦</div>
                    <h3>Your stash is empty.</h3>
                    <p>Items you buy or donate will appear here for handover.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                    {Object.entries(batches).reverse().map(([pin, batchOrders]) => {
                        const firstOrder = batchOrders[0];
                        const isExpired = now > firstOrder.reservationExpiry;
                        const isCompleted = batchOrders.every(o => o.status === 'COMPLETED');
                        const isPending = !isCompleted && !isExpired;

                        return (
                            <div key={pin} className="apple-card" style={{
                                padding: '32px',
                                border: isPending ? '2px solid #0071e3' : '1px solid #eee',
                                background: isExpired ? '#fffcfc' : 'white'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                                    <div>
                                        <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#86868b', textTransform: 'uppercase' }}>
                                            Batch Handover
                                        </span>
                                        <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{batchOrders.length} Items in Bag</h3>
                                    </div>
                                    <span style={{
                                        fontSize: '0.8rem', fontWeight: '800', padding: '6px 12px', borderRadius: '8px',
                                        background: isCompleted ? '#f0fdf4' : isExpired ? '#fee2e2' : '#eef2ff',
                                        color: isCompleted ? '#15803d' : isExpired ? '#991b1b' : '#4338ca'
                                    }}>
                                        {isCompleted ? '✓ COMPLETED' : isExpired ? '⚡ EXPIRED' : '🕒 PENDING HANDOVER'}
                                    </span>
                                </div>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
                                    {batchOrders.map(order => {
                                        const item = items.find(i => i.id === order.itemId);
                                        return (
                                            <div key={order.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#f5f5f7', padding: '8px 16px', borderRadius: '12px' }}>
                                                <img src={item?.image} style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }} />
                                                <div>
                                                    <div style={{ fontSize: '0.85rem', fontWeight: '700' }}>{item?.title}</div>
                                                    <div style={{ fontSize: '0.75rem', color: '#86868b' }}>₹{item?.price}</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {isPending && (
                                    <div style={{
                                        padding: '32px', background: '#1d1d1f', color: 'white', borderRadius: '20px',
                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                    }}>
                                        <div>
                                            <div style={{ fontSize: '0.75rem', fontWeight: '700', opacity: 0.6, textTransform: 'uppercase', marginBottom: '8px' }}>
                                                Show this Pickup PIN
                                            </div>
                                            <div style={{ fontSize: '3.5rem', fontWeight: '800', letterSpacing: '8px', fontFamily: 'monospace' }}>
                                                {pin}
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#ff453a', marginBottom: '8px' }}>
                                                EXPIRES IN
                                            </div>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>
                                                {Math.max(0, Math.floor((firstOrder.reservationExpiry - now) / (1000 * 60 * 60)))}h
                                                <span style={{ fontSize: '1rem', opacity: 0.6 }}> {Math.floor(((firstOrder.reservationExpiry - now) % (1000 * 60 * 60)) / (1000 * 60))}m</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {isPending && (
                                    <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#86868b', textAlign: 'center' }}>
                                        The Receiver (NGO/Admin) must enter this PIN into their Logistics Hub to verify.
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default MyOrders;
