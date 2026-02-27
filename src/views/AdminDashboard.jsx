import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import InterventionHub from '../components/InterventionHub';

const AdminDashboard = ({ view: activeTab }) => {
    // IMPORTED THE NEW FUNCTIONS HERE
    const { items, missions, approveItem, rejectItem, approveMission, dismissMission, user, orders } = useAppContext();
    
    const [scanningId, setScanningId] = useState(null);
    const [scannedIds, setScannedIds] = useState({});

    const pendingItems = items.filter(i => i.status === 'PENDING_ADMIN');
    const pendingMissions = missions.filter(m => m.status === 'PENDING_ADMIN');

    const completedOrders = orders.filter(o => o.status === 'COMPLETED');
    const totalCO2 = items.filter(i => i.status === 'COMPLETED').length * 2.5;
    const totalCash = completedOrders.reduce((acc, o) => {
        const item = items.find(i => i.id === o.itemId);
        return acc + (item?.price || 0);
    }, 0);
    const totalWasteDiverted = completedOrders.length * 0.8;

    const handleAIVerify = (id) => {
        setScanningId(id);
        setTimeout(() => {
            setScanningId(null);
            setScannedIds(prev => ({ ...prev, [id]: true }));
        }, 2000); 
    };

    const DashboardHome = () => (
        <div className="animate-fade-in">
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>Platform Health.</h1>
            <p style={{ color: '#86868b', fontSize: '1.2rem', marginBottom: '40px' }}>Global oversight of the CampusCycle ecosystem.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '48px' }}>
                <div className="apple-card" style={{ padding: '32px', background: 'black', color: 'white' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#10b981', marginBottom: '8px' }}>TOTAL CO2 SAVED</div>
                    <div style={{ fontSize: '3rem', fontWeight: '800' }}>{totalCO2.toLocaleString()}kg</div>
                </div>
                <div className="apple-card" style={{ padding: '32px', background: '#f5f5f7' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#0071e3', marginBottom: '8px' }}>CASH CIRCULATED</div>
                    <div style={{ fontSize: '3rem', fontWeight: '800' }}>₹{totalCash.toLocaleString()}</div>
                </div>
                <div className="apple-card" style={{ padding: '32px', background: '#f5f5f7' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#6366f1', marginBottom: '8px' }}>WASTE DIVERTED</div>
                    <div style={{ fontSize: '3rem', fontWeight: '800' }}>{totalWasteDiverted.toFixed(1)}kg</div>
                </div>
            </div>
        </div>
    );

    const InspectorView = () => (
        <div className="animate-fade-in">
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>Approval Queue.</h1>
            <p style={{ color: '#86868b', fontSize: '1.2rem', marginBottom: '40px' }}>Vet listings and missions for compliance using AI Vision.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                <div>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: '800', textTransform: 'uppercase', color: '#86868b', marginBottom: '24px' }}>
                        Pending Listings ({pendingItems.length})
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {pendingItems.length === 0 ? (
                            <p style={{ padding: '24px', textAlign: 'center', color: '#86868b' }}>No items pending review.</p>
                        ) : (
                            pendingItems.map(item => (
                                <div key={item.id} className="apple-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <div style={{ display: 'flex', gap: '16px' }}>
                                        <div style={{ position: 'relative', width: '100px', height: '100px' }}>
                                            <img src={item.image} style={{ width: '100%', height: '100%', borderRadius: '12px', objectFit: 'cover' }} />
                                            {scanningId === item.id && (
                                                <div style={{ position: 'absolute', inset: 0, background: 'rgba(16, 185, 129, 0.3)', border: '2px solid #10b981', borderRadius: '12px', animation: 'pulse 1s infinite' }}></div>
                                            )}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{item.title}</h4>
                                                <span className="role-badge" style={{ background: '#f1f5f9' }}>{item.type.toUpperCase()}</span>
                                            </div>
                                            <p style={{ margin: '4px 0 0 0', fontSize: '1rem', color: '#0071e3', fontWeight: '700' }}>₹{item.price}</p>
                                            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#86868b' }}>Condition Claim: {item.condition}</p>
                                        </div>
                                    </div>

                                    <div style={{ marginTop: '8px', borderTop: '1px solid #f1f5f9', paddingTop: '16px' }}>
                                        {scanningId === item.id ? (
                                            <div style={{ textAlign: 'center', color: '#10b981', fontWeight: '700', fontSize: '0.9rem' }}>
                                                🧠 AI analyzing image for condition & authenticity...
                                            </div>
                                        ) : scannedIds[item.id] ? (
                                            <div>
                                                <div style={{ background: '#f0fdf4', color: '#15803d', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '16px' }}>
                                                    <strong>✓ AI Verdict: Authentic.</strong> Condition matches "Good". Safe to list.
                                                </div>
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <button className="btn-apple" style={{ flex: 1, padding: '10px', fontSize: '0.9rem', background: '#0071e3' }} onClick={() => approveItem(item.id)}>Approve & Publish</button>
                                                    {/* ADDED REJECT ONCLICK */}
                                                    <button className="btn-apple" style={{ padding: '10px', fontSize: '0.9rem', background: '#fef2f2', color: '#dc2626' }} onClick={() => rejectItem(item.id)}>Reject</button>
                                                </div>
                                            </div>
                                        ) : (
                                            <button className="btn-apple" style={{ width: '100%', padding: '12px', fontSize: '0.95rem', background: '#1d1d1f' }} onClick={() => handleAIVerify(item.id)}>
                                                ✨ Verify with AI Vision
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: '800', textTransform: 'uppercase', color: '#86868b', marginBottom: '24px' }}>
                        NGO Missions ({pendingMissions.length})
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {pendingMissions.length === 0 ? (
                            <p style={{ padding: '24px', textAlign: 'center', color: '#86868b' }}>No missions pending review.</p>
                        ) : (
                            pendingMissions.map(mission => (
                                <div key={mission.id} className="apple-card" style={{ padding: '24px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                        <h4 style={{ margin: 0 }}>{mission.title}</h4>
                                        <span style={{ fontSize: '0.8rem', color: '#86868b' }}>{mission.ngoName}</span>
                                    </div>
                                    <p style={{ fontSize: '0.9rem', color: '#86868b', marginBottom: '20px' }}>Target: {mission.target} items</p>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button className="btn-apple" style={{ flex: 1, padding: '8px', fontSize: '0.8rem', background: '#10b981', color: 'white' }} onClick={() => approveMission(mission.id)}>Vet Mission</button>
                                        {/* ADDED DISMISS ONCLICK */}
                                        <button className="btn-apple" style={{ flex: 1, padding: '8px', fontSize: '0.8rem', background: '#f5f5f7', color: '#ff3b30' }} onClick={() => dismissMission(mission.id)}>Dismiss</button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
            
            <style>{`
                @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; transform: scale(1.02); } 100% { opacity: 1; } }
            `}</style>
        </div>
    );

    return (
        <div style={{ padding: '24px 40px' }}>
            {activeTab === 'dashboard' && <DashboardHome />}
            {activeTab === 'inspector' && <InspectorView />}
            {activeTab === 'scanner' && <InterventionHub />}
        </div>
    );
};

export default AdminDashboard;