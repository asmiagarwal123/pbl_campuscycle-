import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const QRScanner = () => {
    const [scanning, setScanning] = useState(false);
    const [scannedData, setScannedData] = useState(null);

    const handleScan = () => {
        setScanning(true);
        setScannedData(null);
        setTimeout(() => {
            setScanning(true);
            // Simulate heavy scanning animation
            setTimeout(() => {
                setScanning(false);
                setScannedData({
                    studentId: 'STU_2024_081',
                    orderId: 'ORD_101',
                    itemName: 'H&M Cotton Shirt - Blue',
                    interceptId: 'INT_442'
                });
            }, 2000);
        }, 500);
    };

    return (
        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 className="section-title">Node Entry Scanner</h1>
            <p style={{ color: '#86868b', marginBottom: '32px' }}>Scan Student Drop-off Pass to verify entry.</p>

            <div style={{ display: 'grid', gridTemplateColumns: scannedData ? '1fr 1fr' : '1fr', gap: '40px' }}>
                <div className="apple-card" style={{ background: '#000', height: '400px', borderRadius: '32px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{
                        width: '280px',
                        height: '280px',
                        border: '2px solid rgba(255,255,255,0.3)',
                        borderRadius: '24px',
                        position: 'relative'
                    }}>
                        {scanning && (
                            <div className="scan-line" style={{
                                background: 'rgba(52, 211, 153, 0.5)',
                                boxShadow: '0 0 20px #10b981',
                                animation: 'scanMove 1.5s linear infinite'
                            }}></div>
                        )}
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '20px', height: '20px', borderTop: '4px solid #10b981', borderLeft: '4px solid #10b981', borderTopLeftRadius: '12px' }}></div>
                        <div style={{ position: 'absolute', top: 0, right: 0, width: '20px', height: '20px', borderTop: '4px solid #10b981', borderRight: '4px solid #10b981', borderTopRightRadius: '12px' }}></div>
                        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '20px', height: '20px', borderBottom: '4px solid #10b981', borderLeft: '4px solid #10b981', borderBottomLeftRadius: '12px' }}></div>
                        <div style={{ position: 'absolute', bottom: 0, right: 0, width: '20px', height: '20px', borderBottom: '4px solid #10b981', borderRight: '4px solid #10b981', borderBottomRightRadius: '12px' }}></div>
                    </div>

                    {!scannedData && !scanning && (
                        <button
                            className="btn-apple"
                            style={{ position: 'absolute', bottom: '40px' }}
                            onClick={handleScan}
                        >
                            Open Camera
                        </button>
                    )}

                    {scanning && (
                        <div style={{ position: 'absolute', bottom: '40px', color: '#10b981', fontFamily: 'monospace', fontWeight: 'bold' }}>
                            [ SCANNING SEED... ]
                        </div>
                    )}
                </div>

                {scannedData && (
                    <div className="apple-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <span className="role-badge" style={{ background: '#dcfce7', color: '#166534', padding: '8px 24px' }}>
                                VALID PASS DETECTED
                            </span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '1.1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#86868b' }}>Student ID:</span>
                                <span style={{ fontWeight: '600' }}>{scannedData.studentId}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#86868b' }}>Item:</span>
                                <span style={{ fontWeight: '600' }}>{scannedData.itemName}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#86868b' }}>Status:</span>
                                <span style={{ fontWeight: '600', color: '#0071e3' }}>E-Comm Intercept</span>
                            </div>
                        </div>
                        <button className="btn-apple" style={{ marginTop: '40px', width: '100%' }} onClick={() => setScannedData(null)}>
                            Accept Drop-off
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default QRScanner;
