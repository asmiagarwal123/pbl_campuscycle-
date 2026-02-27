import React from 'react';
import { useAppContext } from '../context/AppContext';

const ZoneC = () => {
    const { user, missions } = useAppContext();

    const activeMissions = missions.filter(m => m.status === 'ACTIVE');

    return (
        <div className="animate-fade-in" style={{ padding: '24px' }}>
            <header style={{ marginBottom: '40px' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>Good Karma Hub.</h1>
                <p style={{ color: '#86868b', fontSize: '1.2rem' }}>Support NGO missions and earn campus recognition.</p>
            </header>

            {/* --- Interactive Volunteer Map --- */}
            <div className="apple-card" style={{
                height: '450px', marginBottom: '48px', position: 'relative', overflow: 'hidden', padding: 0,
                background: '#f5f5f7', border: '1px solid #eee'
            }}>
                {/* Simulated Map Background */}
                <div style={{
                    width: '100%', height: '100%',
                    backgroundImage: 'radial-gradient(#d2d2d7 1px, transparent 1px)',
                    backgroundSize: '30px 30px', backgroundPosition: 'center'
                }}></div>

                {/* Mission Pins */}
                {activeMissions.map((m, idx) => {
                    // Random positions for demo
                    const top = 150 + (idx * 60) % 200;
                    const left = 150 + (idx * 120) % 500;
                    const distance = (1.2 + idx * 0.4).toFixed(1);

                    return (
                        <div key={m.id} className="hover-lift" style={{
                            position: 'absolute', top: `${top}px`, left: `${left}px`,
                            cursor: 'pointer', zIndex: 10
                        }}>
                            <div className="animate-pulse" style={{
                                position: 'absolute', width: '40px', height: '40px',
                                background: 'rgba(16, 185, 129, 0.2)', borderRadius: '50%',
                                transform: 'translate(-14px, -14px)'
                            }}></div>
                            <div style={{
                                width: '12px', height: '12px', background: '#10b981',
                                borderRadius: '50%', border: '2px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                            }}></div>

                            <div className="pin-popup" style={{
                                position: 'absolute', bottom: '20px', left: '-10px', width: '180px',
                                background: 'white', padding: '12px', borderRadius: '12px',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.1)', border: '1px solid #eee'
                            }}>
                                <div style={{ fontSize: '0.7rem', fontWeight: '800', color: '#10b981', marginBottom: '4px' }}>{distance}KM AWAY</div>
                                <div style={{ fontWeight: '700', fontSize: '0.85rem' }}>{m.ngoName}</div>
                                <div style={{ fontSize: '0.75rem', color: '#86868b' }}>{m.title}</div>
                            </div>
                        </div>
                    );
                })}

                <div style={{ position: 'absolute', bottom: '24px', left: '24px', background: 'white', padding: '12px 20px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>📍 {activeMissions.length} Active Missions Near You</span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px' }}>
                {activeMissions.map(m => (
                    <div key={m.id} className="apple-card" style={{ padding: '32px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                            <div>
                                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    Active Mission
                                </span>
                                <h3 style={{ margin: '4px 0 0 0', fontSize: '1.5rem', fontWeight: '800' }}>{m.title}</h3>
                                <p style={{ margin: 0, color: '#86868b' }}>by {m.ngoName}</p>
                            </div>
                            <div style={{ fontSize: '2rem' }}>🤝</div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '600' }}>
                                <span>Collection Progress</span>
                                <span>{Math.round((m.collected / m.target) * 100)}%</span>
                            </div>
                            <div style={{ height: '8px', background: '#f3f4f6', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{
                                    width: `${(m.collected / m.target) * 100}%`, height: '100%',
                                    background: 'linear-gradient(90deg, #10b981, #34d399)'
                                }}></div>
                            </div>
                            <p style={{ margin: '12px 0 0 0', fontSize: '0.85rem', color: '#86868b' }}>
                                Target: {m.target} items • {m.collected} received
                            </p>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-apple" style={{ flex: 1, background: '#10b981', color: 'white' }}>Donate Item</button>
                            <button className="btn-apple" style={{ flex: 1, background: '#f5f5f7' }}>Volunteer Time</button>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
                .pin-popup { opacity: 0; transform: translateY(10px); transition: all 0.3s ease; pointer-events: none; }
                .hover-lift:hover .pin-popup { opacity: 1; transform: translateY(0); }
            `}</style>
        </div>
    );
};

export default ZoneC;
