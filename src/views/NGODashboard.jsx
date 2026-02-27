import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import InterventionHub from '../components/InterventionHub';
import HyderabadNGOMap from '../components/HyderabadNGOMap';

// --- Re-designed NGO Layout Modules ---

const DashboardHome = ({ totalDonations, activeMissions, fuelSaved, orders, items, missions }) => {
    const ngoPoints = Array.from(
        new Map(
            missions
                .filter(m => typeof m.lat === 'number' && typeof m.lng === 'number')
                .map(m => [
                    m.ngoName,
                    {
                        id: m.id,
                        name: m.ngoName,
                        lat: m.lat,
                        lng: m.lng,
                        title: m.title,
                    }
                ])
        ).values()
    );

    return (
    <div className="animate-fade-in">
        <header style={{ marginBottom: '48px' }}>
            <h1 style={{ fontSize: '3.5rem', fontWeight: '800', letterSpacing: '-0.05em', marginBottom: '12px' }}>Operational Hub.</h1>
            <p style={{ color: '#86868b', fontSize: '1.4rem' }}>Unified logistics and mission oversight for the campus.</p>
        </header>

        {/* SIDE-BY-SIDE MAIN GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '40px', alignItems: 'start' }}>

            {/* LEFT: Activity & Stats */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                {/* Stats Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
                    <div className="apple-card" style={{ padding: '32px', border: 'none', background: '#f0fdf4' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>📦</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', color: '#15803d' }}>{totalDonations}</div>
                        <div className="label" style={{ color: '#166534', margin: 0 }}>Items Collected</div>
                    </div>
                    <div className="apple-card" style={{ padding: '32px', border: 'none', background: '#eef2ff' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🚀</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', color: '#4338ca' }}>{activeMissions}</div>
                        <div className="label" style={{ color: '#3730a3', margin: 0 }}>Active Needs</div>
                    </div>
                    <div className="apple-card" style={{ padding: '32px', border: 'none', background: '#fff7ed' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>⛽</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', color: '#c2410c' }}>{fuelSaved}km</div>
                        <div className="label" style={{ color: '#9a3412', margin: 0 }}>CO₂ Mitigation</div>
                    </div>
                </div>

                {/* Logistics Table */}
                <div className="apple-card" style={{ padding: '0', border: 'none', boxShadow: 'var(--shadow-premium)', overflow: 'hidden' }}>
                    <div style={{ padding: '24px 32px', borderBottom: '1px solid #f2f2f7', background: 'white' }}>
                        <h3 style={{ margin: 0, fontSize: '1.4rem', fontWeight: '800' }}>Live Logbook</h3>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead style={{ background: '#fbfbfd' }}>
                                <tr>
                                    <th style={{ padding: '20px 32px', fontSize: '0.8rem', color: '#86868b', textTransform: 'uppercase' }}>Token</th>
                                    <th style={{ padding: '20px 32px', fontSize: '0.8rem', color: '#86868b', textTransform: 'uppercase' }}>Item</th>
                                    <th style={{ padding: '20px 32px', fontSize: '0.8rem', color: '#86868b', textTransform: 'uppercase' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.slice().reverse().slice(0, 6).map(order => {
                                    const item = items.find(i => i.id === order.itemId);
                                    return (
                                        <tr key={order.id} style={{ borderBottom: '1px solid #f2f2f7' }}>
                                            <td style={{ padding: '20px 32px', fontFamily: 'monospace', color: '#86868b' }}>#{order.id.slice(-6).toUpperCase()}</td>
                                            <td style={{ padding: '20px 32px', fontWeight: '700' }}>{item?.title || 'Unknown Item'}</td>
                                            <td style={{ padding: '20px 32px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: order.status === 'COMPLETED' ? '#10b981' : '#f59e0b' }}></div>
                                                    <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>{order.status}</span>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* RIGHT: Quick Controls, NGO Map & Profile Card */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <div className="apple-card" style={{ padding: '40px', background: '#1d1d1f', color: 'white', border: 'none' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>⚡</div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Verify Batch</h3>
                    <p style={{ opacity: 0.7, marginBottom: '24px' }}>Found a student with a PIN? Verify the transaction instantly.</p>
                    <button className="btn-apple" style={{ background: 'white', color: 'black', width: '100%' }}>Launch Scanner</button>
                </div>

                <div className="apple-card" style={{ padding: 0, height: '260px', overflow: 'hidden' }}>
                    <HyderabadNGOMap ngos={ngoPoints} />
                </div>

                <div className="apple-card" style={{ padding: '32px', border: '1px solid #f2f2f7', background: 'white' }}>
                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: '800' }}>NGO Profile</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#34c759', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '800' }}>SF</div>
                        <div>
                            <div style={{ fontWeight: '800' }}>Sunshine Foundation</div>
                            <div style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: '700' }}>✓ VERIFIED PARTNER</div>
                        </div>
                    </div>
                    <div style={{ borderTop: '1px solid #f2f2f7', paddingTop: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontSize: '0.9rem', color: '#86868b' }}>Reputation</span>
                            <span style={{ fontWeight: '800' }}>4.9/5.0</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.9rem', color: '#86868b' }}>Response Time</span>
                            <span style={{ fontWeight: '800' }}>&lt; 15 mins</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
)};

const MissionsView = ({ missions, user, setIsCreateModalOpen }) => (
    <div className="animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '56px' }}>
            <div>
                <h1 style={{ fontSize: '3.5rem', fontWeight: '800', letterSpacing: '-0.05em', marginBottom: '12px' }}>Needs & Missions.</h1>
                <p style={{ color: '#86868b', fontSize: '1.4rem' }}>Broadcast your requirements to the campus student body.</p>
            </div>
            <button className="btn-apple" style={{ background: '#1d1d1f' }} onClick={() => setIsCreateModalOpen(true)}>+ New Campaign</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
            {missions.filter(m => m.ngoName === user.name).map(m => (
                <div key={m.id} className="market-card" style={{ padding: '48px', background: 'white', border: 'none', boxShadow: 'var(--shadow-premium)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
                        <div className="glass-badge" style={{ background: m.status === 'ACTIVE' ? '#f0fdf4' : '#fff7ed', color: m.status === 'ACTIVE' ? '#15803d' : '#c2410c' }}>
                            {m.status.replace('_', ' ')}
                        </div>
                        <div style={{ fontWeight: '800', color: '#86868b' }}>TARGET: {m.target} ITEMS</div>
                    </div>

                    <h3 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '20px' }}>{m.title}</h3>

                    <div style={{ marginBottom: '32px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                            <span style={{ fontWeight: '800' }}>Progress</span>
                            <span style={{ fontWeight: '800', color: '#10b981' }}>{m.collected} / {m.target}</span>
                        </div>
                        <div style={{ height: '12px', background: '#f5f5f7', borderRadius: '6px', overflow: 'hidden' }}>
                            <div style={{
                                width: `${Math.min(100, (m.collected / m.target) * 100)}%`,
                                height: '100%',
                                background: 'linear-gradient(90deg, #10b981, #34d399)'
                            }}></div>
                        </div>
                    </div>

                    <button className="btn-apple" style={{ width: '100%', background: '#f5f5f7', color: 'black', border: '1px solid #eee' }}>View Specific Inventory</button>
                </div>
            ))}
        </div>
    </div>
);

const NGODashboard = ({ currentView }) => {
    const { missions, createMission, user, orders, items } = useAppContext();
    
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [modalStep, setModalStep] = useState(1); // Added Step state for the smooth transition

    const [title, setTitle] = useState('');
    const [target, setTarget] = useState(100);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await createMission({ title, target, ngoName: user.name, urgency: 'High' });
            // Transition to the success screen instead of using an alert
            setModalStep(2);
        } catch (e2) {
            alert(e2?.message || 'Failed to create mission');
        }
    };

    const handleCloseModal = () => {
        setIsCreateModalOpen(false);
        // Reset the form silently after the modal fades out
        setTimeout(() => {
            setModalStep(1);
            setTitle('');
            setTarget(100);
        }, 300);
    };

    const completedOrders = orders.filter(o => o.status === 'COMPLETED');
    const totalDonations = items.filter(i => i.type === 'donate' && i.status === 'COMPLETED').length;
    const fuelSaved = Math.max(0, (completedOrders.length - 1) * 5);

    return (
        <div style={{ padding: '0 40px 100px' }}>
            {currentView === 'dashboard' && (
                <DashboardHome
                    totalDonations={totalDonations}
                    activeMissions={missions.filter(m => m.status === 'ACTIVE').length}
                    fuelSaved={fuelSaved}
                    orders={orders}
                    items={items}
                    missions={missions}
                />
            )}
            {currentView === 'needs' && <MissionsView missions={missions} user={user} setIsCreateModalOpen={setIsCreateModalOpen} />}
            {currentView === 'scanner' && <InterventionHub />}

            {/* UPGRADED PREMIUM MODAL */}
            {isCreateModalOpen && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.4)',
                    backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex',
                    alignItems: 'center', justifyContent: 'center', padding: '20px'
                }}>
                    <div className="animate-scale-in" style={{
                        background: 'white', width: '100%', maxWidth: '500px',
                        borderRadius: '28px', position: 'relative', overflow: 'hidden',
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', padding: '48px'
                    }}>
                        {/* Fixed Absolute Close Button */}
                        <button onClick={handleCloseModal} style={{
                            position: 'absolute', top: '24px', right: '24px', width: '36px', height: '36px',
                            borderRadius: '50%', background: '#f5f5f7', border: 'none', fontSize: '1.2rem',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#86868b', transition: 'all 0.2s'
                        }}>✕</button>

                        {/* STEP 1: Form Input */}
                        {modalStep === 1 && (
                            <form onSubmit={handleCreate} className="animate-fade-in">
                                <h2 style={{ fontSize: '2.2rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>
                                    Start Mission.
                                </h2>
                                <p style={{ color: '#86868b', fontSize: '1rem', marginBottom: '32px' }}>
                                    Define what you need from the community.
                                </p>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>Campaign Title</label>
                                        <input style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none' }}
                                            placeholder="e.g. Old Coats for Local Shelter" required value={title} onChange={e => setTitle(e.target.value)} />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>Target Item Count</label>
                                        <input style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none' }}
                                            type="number" required value={target} onChange={e => setTarget(e.target.value)} />
                                    </div>
                                </div>

                                <button type="submit" style={{ 
                                    width: '100%', padding: '18px', borderRadius: '14px', background: '#10b981', 
                                    color: 'white', fontSize: '1.1rem', fontWeight: '700', border: 'none', 
                                    cursor: 'pointer', marginTop: '32px', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)' 
                                }}>
                                    Initiate Mission
                                </button>
                            </form>
                        )}

                        {/* STEP 2: Smooth Success Animation */}
                        {modalStep === 2 && (
                            <div style={{ textAlign: 'center', padding: '20px 0' }} className="animate-fade-in">
                                <div style={{ width: '80px', height: '80px', background: '#f0fdf4', color: '#10b981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', margin: '0 auto 24px' }}>✓</div>
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '12px' }}>Mission Initiated!</h2>
                                <p style={{ color: '#86868b', fontSize: '1.1rem', marginBottom: '40px' }}>
                                    Your mission has been sent to the Admin portal for verification. It will appear on the student marketplace once approved.
                                </p>
                                <button style={{ width: '100%', padding: '18px', borderRadius: '14px', background: '#f1f5f9', color: '#1e293b', fontSize: '1.1rem', fontWeight: '700', border: 'none', cursor: 'pointer' }} onClick={handleCloseModal}>
                                    Done
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NGODashboard;