import React, { useState } from 'react';
import './ImpactMap.css';

const CAMPUS_DESTINATIONS = [
    { id: 'node_1', name: 'Hostel A Gate', lat: 30, lng: 20, type: 'Drop Node', status: 'accepting' },
    { id: 'node_2', name: 'Main Library', lat: 50, lng: 55, type: 'Drop Node', status: 'full' },
    { id: 'node_3', name: 'Canteen Hub', lat: 70, lng: 25, type: 'Drop Node', status: 'accepting' },
];

const ImpactMap = ({ partners }) => {
    const [activePin, setActivePin] = useState(null);

    return (
        <div className="map-container animate-fade-in">
            <div className="map-overlay">
                <h3 style={{ fontSize: '0.9rem', fontWeight: '700' }}>📍 Logistics Network: Zone C</h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{partners.length} Destinations + {CAMPUS_DESTINATIONS.length} Collection Nodes</p>
            </div>

            <svg className="map-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Simple Campus Grid Background */}
                <defs>
                    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#e1e1e6" strokeWidth="0.5" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />

                {/* Schematic Roads */}
                <path d="M 0 50 Q 50 40 100 50" fill="none" stroke="#d2d2d7" strokeWidth="2" strokeDasharray="2,2" />
                <path d="M 50 0 L 50 100" fill="none" stroke="#d2d2d7" strokeWidth="2" strokeDasharray="2,2" />

                {/* Static Collection Nodes (Logistics Pins) */}
                {CAMPUS_DESTINATIONS.map(node => (
                    <g key={node.id} transform={`translate(${node.lng}, ${node.lat}) scale(0.1)`}>
                        <circle cx="0" cy="0" r="12" fill="#22c55e" opacity="0.2" />
                        <circle cx="0" cy="0" r="6" fill="#22c55e" />
                        {node.status === 'accepting' && (
                            <text x="5" y="-10" fontSize="12" style={{ pointerEvents: 'none' }}>🛍️</text>
                        )}
                        <text x="0" y="25" fontSize="14" fontWeight="600" textAnchor="middle" fill="#1e293b" style={{ pointerEvents: 'none' }}>{node.name}</text>
                    </g>
                ))}

                {/* Impact Pins */}
                {partners.map(partner => (
                    <g key={partner.id}
                        className="map-pin"
                        onClick={() => setActivePin(partner)}
                        transform={`translate(${partner.lng}, ${partner.lat}) scale(0.1)`}
                    >
                        <circle className="pin-shadow" cx="0" cy="0" r="10" />
                        <path
                            d="M0 -40 C-15 -40 -20 -25 -20 -15 C-20 0 0 20 0 20 C0 20 20 0 20 -15 C20 -25 15 -40 0 -40"
                            fill={partner.type === 'NGO' ? 'var(--primary)' : 'var(--accent)'}
                        />
                        <circle cx="0" cy="-15" r="8" fill="white" />
                    </g>
                ))}
            </svg>

            {activePin && (
                <div className="map-popup" style={{ left: `${activePin.lng}%`, top: `${activePin.lat}%`, marginTop: '-180px', marginLeft: '-120px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span className="role-badge" style={{ background: activePin.type === 'NGO' ? '#e0f2fe' : '#f0fdf4', color: activePin.type === 'NGO' ? '#0369a1' : '#15803d' }}>
                            {activePin.type}
                        </span>
                        <button style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1.2rem' }} onClick={() => setActivePin(null)}>✕</button>
                    </div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{activePin.ngoName}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '12px' }}>{activePin.address}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: '600' }}>Needs: {activePin.category}</span>
                        <button className="btn-apple" style={{ padding: '4px 12px', fontSize: '0.75rem' }}>View List</button>
                    </div>
                </div>
            )}

            <div className="map-legend">
                <div className="legend-item">
                    <span className="dot" style={{ background: 'var(--primary)' }}></span>
                    <span>NGOs</span>
                </div>
                <div className="legend-item">
                    <span className="dot" style={{ background: 'var(--accent)' }}></span>
                    <span>Schools</span>
                </div>
            </div>
        </div>
    );
};

export default ImpactMap;
