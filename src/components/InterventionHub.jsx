import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const InterventionHub = () => {
    const { verifyPin, orders, items } = useAppContext();
    const [pin, setPin] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);
    const [result, setResult] = useState(null); // { success, message }

    const handleVerify = async (e) => {
        e.preventDefault();
        if (pin.length !== 4) return;

        setIsVerifying(true);
        setResult(null);

        try {
            const success = await verifyPin(pin);
            if (success) {
                setResult({ success: true, message: 'PIN Verified. Exchange Authorized.' });
                setPin('');
            } else {
                setResult({ success: false, message: 'Invalid or Expired PIN.' });
            }
        } catch (e2) {
            setResult({ success: false, message: e2?.message || 'Verification failed.' });
        } finally {
            setIsVerifying(false);
        }
    };

    return (
        <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <header style={{ marginBottom: '40px', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>Logistics Hub.</h1>
                <p style={{ color: '#86868b', fontSize: '1.2rem' }}>Enter the student's 4-digit PIN to release the transaction.</p>
            </header>

            <div className="apple-card" style={{ padding: '48px', textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '24px' }}>🛡️</div>
                <form onSubmit={handleVerify}>
                    <div style={{ position: 'relative', marginBottom: '32px' }}>
                        <input
                            type="text"
                            maxLength="4"
                            placeholder="0 0 0 0"
                            value={pin}
                            onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                            style={{
                                width: '100%',
                                fontSize: '4rem',
                                padding: '24px',
                                textAlign: 'center',
                                letterSpacing: '16px',
                                fontWeight: '800',
                                border: '2px solid #eee',
                                borderRadius: '24px',
                                background: '#fbfbfd',
                                fontFamily: 'monospace',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-apple"
                        disabled={pin.length !== 4 || isVerifying}
                        style={{ width: '100%', padding: '20px', fontSize: '1.2rem', background: '#0071e3', color: 'white' }}
                    >
                        {isVerifying ? 'Verifying Securely...' : 'Unlock Transaction'}
                    </button>
                </form>

                {result && (
                    <div className="animate-scale-in" style={{
                        marginTop: '32px', padding: '20px', borderRadius: '16px',
                        background: result.success ? '#f0fdf4' : '#fef2f2',
                        color: result.success ? '#15803d' : '#991b1b',
                        fontWeight: '700'
                    }}>
                        {result.success ? '✅ ' : '❌ '} {result.message}
                    </div>
                )}
            </div>

            <div style={{ marginTop: '48px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '20px' }}>The PIN Rule</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="apple-card" style={{ padding: '20px', background: '#f5f5f7' }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>👤</div>
                        <p style={{ fontSize: '0.85rem', margin: 0 }}><strong>Buyer/Donor</strong> holds the PIN in their "My Orders".</p>
                    </div>
                    <div className="apple-card" style={{ padding: '20px', background: '#f5f5f7' }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🏢</div>
                        <p style={{ fontSize: '0.85rem', margin: 0 }}><strong>Logistics Node (NGO)</strong> enters the PIN to finalize.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InterventionHub;
