import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import './AIInspector.css';

const AIInspector = ({ showToast }) => {
    const { interceptedItems, approveIntercept } = useAppContext();
    const [takingPhotos, setTakingPhotos] = useState(false);
    const [currentPhoto, setCurrentPhoto] = useState(0);
    const [scanning, setScanning] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [activeItem, setActiveItem] = useState(null);

    const startScan = (item) => {
        setActiveItem(item);
        setTakingPhotos(true);
        setCurrentPhoto(0);

        // Photo 1: Label
        setTimeout(() => setCurrentPhoto(1), 800);
        // Photo 2: Logo
        setTimeout(() => setCurrentPhoto(2), 1600);
        // Photo 3: Defect
        setTimeout(() => setCurrentPhoto(3), 2400);

        setTimeout(() => {
            setTakingPhotos(false);
            setScanning(true);
            setShowResult(false);

            setTimeout(() => {
                setScanning(false);
                setShowResult(true);
            }, 3000);
        }, 3200);
    };

    const handleApprove = () => {
        approveIntercept(activeItem.id, 'Grade B', 250);
        setActiveItem(null);
        setShowResult(false);
        showToast('Item successfully processed and listed for resale.', 'success');
    };

    const pendingItems = interceptedItems.filter(i => i.status === 'Pending Inspector');

    return (
        <div className="inspector-container">
            <header>
                <h2 className="sub-title">AI Inspection Station</h2>
                <p style={{ color: '#86868b' }}>Automatic grading & pricing for intercepted returns.</p>
            </header>

            {activeItem ? (
                <div className="scanner-view">
                    <img src={activeItem.image} className={`scanner-img ${takingPhotos ? 'photo-flash' : ''}`} alt="Scanning" />

                    <div className="scan-status" style={{ color: takingPhotos ? '#0071e3' : (scanning ? '#10b981' : '#ff3b30') }}>
                        {takingPhotos ? `> SNAPSHOT ${currentPhoto}/3: ${['INITIALIZING', 'BRAND AUTHENTICATION', 'LOGO VERIFICATION', 'ANOMALY DETECTION'][currentPhoto]}` : (scanning ? '> RUNNING NEURAL DIAGNOSTICS...' : '> ANALYSIS COMPLETE')}
                    </div>

                    <div className="scan-overlay">
                        <div className="scan-grid"></div>
                        {takingPhotos && <div className="camera-focus"></div>}
                        {scanning && <div className="scan-line"></div>}
                        {showResult && <div className="defect-box"></div>}
                    </div>

                    {/* Capture Reel */}
                    <div style={{ position: 'absolute', bottom: '20px', left: '20px', display: 'flex', gap: '10px', zIndex: 10 }}>
                        {[1, 2, 3].map(i => (
                            <div key={i} style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '8px',
                                border: `2px solid ${currentPhoto >= i ? '#10b981' : 'rgba(255,255,255,0.3)'}`,
                                background: currentPhoto >= i ? `url(${activeItem.image})` : 'rgba(0,0,0,0.5)',
                                backgroundSize: 'cover',
                                transition: 'all 0.3s ease'
                            }}></div>
                        ))}
                    </div>

                    {showResult && (
                        <div className="analysis-card">
                            <div style={{ marginBottom: '16px' }}>
                                <span className="role-badge" style={{ background: '#fef2f2', color: '#dc2626', marginBottom: '8px', display: 'inline-block' }}>
                                    DEFECT DETECTED
                                </span>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Cosmetic Analysis</h3>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Detected:</span>
                                    <span style={{ fontWeight: '600' }}>Minor Patch (Shoulder)</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Visual Grade:</span>
                                    <span style={{ fontWeight: '600', color: '#0071e3' }}>B (Good)</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Suggested Price:</span>
                                    <span style={{ fontWeight: '600' }}>🪙 250</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '8px', marginTop: '24px' }}>
                                <button className="btn-apple" style={{ flex: 1, padding: '10px' }} onClick={handleApprove}>
                                    Approve & List
                                </button>
                                <button className="btn-apple" style={{ flex: 1, padding: '10px', background: '#f5f5f7', color: '#ff3b30' }} onClick={() => setActiveItem(null)}>
                                    Reject
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                <div className="apple-card" style={{ padding: '60px', textAlign: 'center' }}>
                    {pendingItems.length > 0 ? (
                        <div>
                            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>👕</span>
                            <h3>{pendingItems.length} Items Waiting for Inspection</h3>
                            <p style={{ color: '#86868b', margin: '16px 0 32px' }}>Items intercepted from campus e-commerce returns.</p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
                                {pendingItems.map(item => (
                                    <div key={item.id} className="apple-card" style={{ padding: '16px', boxShadow: 'none', border: '1px solid #f5f5f7' }}>
                                        <img src={item.image} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '12px', marginBottom: '12px' }} alt="" />
                                        <button className="btn-apple" style={{ width: '100%', padding: '8px', fontSize: '0.8rem' }} onClick={() => startScan(item)}>
                                            Start AI Scan
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div>
                            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>✅</span>
                            <h3>Queue Empty</h3>
                            <p style={{ color: '#86868b' }}>No pending returns to inspect right now.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AIInspector;
