import React from 'react';
import { useAppContext } from '../context/AppContext';
import HyderabadNGOMap from '../components/HyderabadNGOMap';

const ZoneC = () => {
    const { user, missions } = useAppContext();

    const activeMissions = missions.filter(m => m.status === 'ACTIVE');

    const ngoPoints = Array.from(
        new Map(
            activeMissions.map(m => [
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
        <div className="animate-fade-in" style={{ padding: '24px' }}>
            <header style={{ marginBottom: '40px' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>Good Karma Hub.</h1>
                <p style={{ color: '#86868b', fontSize: '1.2rem' }}>Support NGO missions and earn campus recognition.</p>
            </header>

            {/* --- Live Hyderabad NGO Map (Google Maps) --- */}
            <div
                className="apple-card"
                style={{
                    height: '450px',
                    marginBottom: '48px',
                    padding: 0,
                    overflow: 'hidden',
                    border: '1px solid #eee',
                }}
            >
                <HyderabadNGOMap ngos={ngoPoints} />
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

            <style>{``}</style>
        </div>
    );
};

export default ZoneC;
