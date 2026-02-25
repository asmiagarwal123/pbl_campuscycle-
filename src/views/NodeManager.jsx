import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const NodeManager = () => {
    const {
        transactions, setTransactions,
        activePass, setActivePass
    } = useAppContext();
    const [scanMode, setScanMode] = useState(null); // 'drop' or 'pick'

    const handleVerify = (trId) => {
        if (!activePass) {
            alert("❌ ERROR: No active Student Pickup PIN found. Student must generate a PIN first.");
            return;
        }

        const inputPin = prompt(`🔐 SECURE HANDSHAKE: Enter student PIN for ${activePass.item}`);

        if (inputPin === String(activePass.pin)) {
            alert('✅ VERIFIED: PIN matches Student Pass. Item accepted into Node inventory.');
            setTransactions(prev => prev.map(t => t.id === trId ? { ...t, status: 'ready_for_pickup' } : t));
            setActivePass(null); // Clear pass after verification
        } else {
            alert("❌ INVALID PIN: Handshake failed. Please check the Student Dashboard.");
        }
    };

    if (scanMode) {
        return (
            <div className="animate-fade-in" style={{ height: '70vh', display: 'flex', flexDirection: 'column' }}>
                <header style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button className="btn btn-secondary" onClick={() => setScanMode(null)}>←</button>
                    <h2>Scanning {scanMode === 'drop' ? 'Drop-off' : 'Collection'}</h2>
                </header>

                <div style={{
                    flex: 1,
                    background: '#000',
                    borderRadius: '24px',
                    border: '4px solid var(--primary)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <div style={{
                        width: '200px',
                        height: '200px',
                        border: '2px solid var(--primary)',
                        boxShadow: '0 0 50px rgba(99, 102, 241, 0.5)',
                        position: 'relative'
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            left: '0',
                            width: '100%',
                            height: '2px',
                            background: 'var(--primary)',
                            animation: 'scan 2s linear infinite'
                        }}></div>
                    </div>
                    <p style={{ position: 'absolute', bottom: '40px', color: '#fff' }}>Align QR Code within frame</p>
                </div>

                <style>{`
          @keyframes scan {
            0% { top: 0; }
            100% { top: 100%; }
          }
        `}</style>

                <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => {
                    if (transactions.length > 0) {
                        handleVerify(transactions[0].id);
                        setScanMode(null);
                    } else {
                        alert('No pending transactions to verify.');
                        setScanMode(null);
                    }
                }}>
                    Simulate Successful Scan
                </button>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '24px' }}>
                <h2 className="text-gradient">Node Dashboard</h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Manager Portal: Node #1 (Canteen)</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                <button
                    className="glass-card"
                    style={{ padding: '24px', textAlign: 'center', background: 'var(--glass)' }}
                    onClick={() => setScanMode('drop')}
                >
                    <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '8px' }}>📥</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: '700' }}>ACCEPT DROP</span>
                </button>
                <button
                    className="glass-card"
                    style={{ padding: '24px', textAlign: 'center', background: 'var(--glass)' }}
                    onClick={() => setScanMode('pick')}
                >
                    <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '8px' }}>📤</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: '700' }}>RELEASE ITEM</span>
                </button>
            </div>

            <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>Active Inventory ({transactions.length})</h3>

            <div style={{ display: 'grid', gap: '12px' }}>
                {transactions.map(tr => (
                    <div key={tr.id} className="glass-card" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>TRX #{tr.id.slice(-4)}</p>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                {tr.status.replace(/_/g, ' ').toUpperCase()}
                            </p>
                        </div>
                        {tr.status === 'pending_dropoff' && (
                            <button
                                className="btn btn-primary"
                                style={{ fontSize: '0.7rem', padding: '6px 12px' }}
                                onClick={() => handleVerify(tr.id)}
                            >
                                Verify
                            </button>
                        )}
                    </div>
                ))}
                {transactions.length === 0 && (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>
                        No pending transactions at this Node.
                    </p>
                )}
            </div>
        </div>
    );
};

export default NodeManager;
