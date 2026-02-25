import React, { useState } from 'react';

const ShopkeeperView = () => {
    const [sold, setSold] = useState(false);

    return (
        <div style={{
            maxWidth: '480px',
            margin: '0 auto',
            background: '#fbfbfd',
            minHeight: '100vh',
            padding: '24px',
            fontFamily: '-apple-system, system-ui, sans-serif'
        }}>
            <header style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '40px' }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📦</div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.03em' }}>CampusCycle B2B</h1>
                <p style={{ color: '#86868b' }}>Liquidation Channel • Batch #402</p>
            </header>

            {sold ? (
                <div className="apple-card animate-fade-in" style={{ textAlign: 'center', padding: '60px 24px' }}>
                    <span style={{ fontSize: '3rem', display: 'block', marginBottom: '20px' }}>🎉</span>
                    <h2 style={{ marginBottom: '12px' }}>Inventory Secured!</h2>
                    <p style={{ color: '#86868b' }}>A lot of 5 Grade-B items has been assigned to your shop ID #832. Pickup ready tomorrow.</p>
                    <button
                        className="btn-apple"
                        style={{ marginTop: '32px', width: '100%' }}
                        onClick={() => window.close()}
                    >
                        Close Portal
                    </button>
                </div>
            ) : (
                <div className="animate-fade-in">
                    <div className="apple-card" style={{ padding: '0', overflow: 'hidden', marginBottom: '32px' }}>
                        <div style={{ height: '200px', display: 'flex', gap: '4px' }}>
                            <img src="https://images.unsplash.com/photo-1588359348347-9bc6cbb6cf97?auto=format&fit=crop&q=80&w=200" style={{ width: '50%', height: '100%', objectFit: 'cover' }} alt="" />
                            <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=200" style={{ width: '50%', height: '100%', objectFit: 'cover' }} alt="" />
                        </div>
                        <div style={{ padding: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                <span className="role-badge" style={{ background: '#f5f5f7' }}>LOT #402</span>
                                <span style={{ color: '#10b981', fontWeight: '700' }}>Ends in 2h 45m</span>
                            </div>
                            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Mixed Apparel: 5 Items (Grade B)</h2>
                            <p style={{ color: '#86868b', fontSize: '0.9rem', marginBottom: '24px' }}>
                                Verified campus-node returns. Assorted sizes. Ready for secondary market sale.
                            </p>

                            <div style={{ background: '#f5f5f7', padding: '16px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <p style={{ fontSize: '0.75rem', color: '#86868b', textTransform: 'uppercase' }}>Current Bid</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>₹800.00</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: '0.75rem', color: '#86868b', textTransform: 'uppercase' }}>Items</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>5</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button
                        className="btn-apple"
                        style={{ width: '100%', padding: '20px', fontSize: '1.2rem', boxShadow: '0 10px 30px rgba(0,113,227,0.3)' }}
                        onClick={() => setSold(true)}
                    >
                        Accept Batch for ₹800
                    </button>

                    <p style={{ textAlign: 'center', color: '#86868b', fontSize: '0.8rem', marginTop: '24px' }}>
                        Exclusive campus liquidation link. Do not share.
                    </p>
                </div>
            )}
        </div>
    );
};

export default ShopkeeperView;
