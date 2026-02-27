import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const ISOBoard = () => {
    const { requests, createRequest } = useAppContext();
    const [newRequest, setNewRequest] = useState('');

    const handlePost = () => {
        if (!newRequest.trim()) return;
        createRequest(newRequest);
        setNewRequest('');
    };

    const formatTimestamp = (ts) => {
        const diff = Date.now() - ts;
        if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
        return `${Math.floor(diff / 86400000)}d ago`;
    };

    return (
        <div className="animate-fade-in" style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
            <header style={{ marginBottom: '64px', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3.5rem', fontWeight: '800', letterSpacing: '-0.05em', marginBottom: '12px' }}>ISO Board.</h1>
                <p style={{ color: '#86868b', fontSize: '1.4rem' }}>"In Search Of" — Post your needs, let the campus provide.</p>
            </header>

            <div className="apple-card" style={{ marginBottom: '64px', padding: '48px', background: '#fbfbfd', border: 'none', boxShadow: 'var(--shadow-premium)' }}>
                <h3 style={{ margin: '0 0 24px 0', fontSize: '1.4rem', fontWeight: '800' }}>Post a New Request</h3>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <input
                        className="inp"
                        placeholder="What item are you looking for? (e.g. Lab Coat, Kettle)"
                        style={{ flex: 1, padding: '20px' }}
                        value={newRequest}
                        onChange={(e) => setNewRequest(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handlePost()}
                    />
                    <button className="btn-apple" style={{ minWidth: '180px', padding: '0 32px' }} onClick={handlePost}>Post Request</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                {requests.slice().reverse().map(wish => (
                    <div key={wish.id} className="market-card" style={{
                        padding: '32px',
                        opacity: wish.status === 'FULFILLED' ? 0.6 : 1,
                        background: 'white',
                        border: 'none',
                        boxShadow: 'var(--shadow-premium)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <div className="glass-badge" style={{ background: '#f5f5f7', border: 'none' }}>
                                {wish.status}
                            </div>
                            <span style={{ fontSize: '0.85rem', color: '#86868b', fontWeight: '600' }}>{formatTimestamp(wish.timestamp)}</span>
                        </div>

                        <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {wish.userName} IS LOOKING FOR:
                        </h4>
                        <h3 style={{ margin: '0 0 24px 0', fontSize: '1.6rem', fontWeight: '800', color: '#0071e3' }}>
                            {wish.title}
                        </h3>

                        {wish.status === 'OPEN' && (
                            <button className="btn-apple" style={{
                                width: '100%',
                                background: '#f5f5f7',
                                color: '#0071e3',
                                fontWeight: '800'
                            }}>
                                I Can Provide This
                            </button>
                        )}
                        {wish.status === 'FULFILLED' && (
                            <div style={{ textAlign: 'center', color: '#10b981', fontWeight: '800' }}>✓ FULFILLED</div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ISOBoard;
