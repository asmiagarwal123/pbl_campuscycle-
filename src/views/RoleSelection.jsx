import React from 'react';
import { useAppContext } from '../context/AppContext';

const RoleSelection = () => {
    const { setRole } = useAppContext();

    const roles = [
        { id: 'student', title: 'Student Portal', icon: '🎓', desc: 'Securely buy, sell, and redistribute items within the campus ecosystem.' },
        { id: 'ngo', title: 'NGO & Partners', icon: '🤝', desc: 'Coordinate donations and manage sustainable redistribution networks.' },
        { id: 'admin', title: 'Platform Administration', icon: '⚙️', desc: 'Monitor system health, analytics, and regional logistics nodes.' },
    ];

    return (
        <div style={{
            minHeight: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at center, #ffffff 0%, #f5f5f7 100%)',
            padding: '60px 20px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Professional Logo Header - Centered */}
            <div style={{ marginBottom: '60px', textAlign: 'center' }}>
                <span className="logo" style={{
                    fontSize: '1.8rem',
                    color: 'var(--primary)',
                    fontWeight: '700',
                    letterSpacing: '-0.02em',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px'
                }}>
                    <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px' }}></div>
                    CAMPUSCYCLE
                </span>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '900px' }}>
                <h1 style={{
                    fontSize: '3.5rem',
                    fontWeight: '800',
                    letterSpacing: '-0.05em',
                    marginBottom: '24px',
                    lineHeight: '1.1',
                    color: '#1d1d1f'
                }}>
                    The Next Generation of <br />
                    <span style={{ color: 'var(--primary)' }}>Campus Logistics.</span>
                </h1>
                <p style={{
                    fontSize: '1.4rem',
                    color: '#86868b',
                    fontWeight: '500',
                    maxWidth: '640px',
                    margin: '0 auto',
                    lineHeight: '1.5'
                }}>
                    A professional-grade circular economy engine for sustainable campus redistribution and return intercepts.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '32px',
                maxWidth: '1100px',
                width: '100%'
            }}>
                {roles.map(role => (
                    <div
                        key={role.id}
                        className="apple-card"
                        style={{
                            padding: '48px 32px',
                            cursor: 'pointer',
                            textAlign: 'center',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '24px',
                            background: 'rgba(255,255,255,0.8)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(0,0,0,0.05)',
                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                            borderRadius: '28px'
                        }}
                        onClick={() => setRole(role.id)}
                    >
                        <span style={{ fontSize: '4rem', marginBottom: '8px' }}>{role.icon}</span>
                        <div style={{ flex: 1 }}>
                            <h2 style={{ fontSize: '1.6rem', fontWeight: '700', marginBottom: '12px', color: '#1d1d1f' }}>{role.title}</h2>
                            <p style={{ color: '#86868b', fontSize: '0.95rem', lineHeight: '1.6' }}>{role.desc}</p>
                        </div>
                        <button className="btn-apple" style={{ marginTop: 'auto', width: '100%', padding: '14px', borderRadius: '14px' }}>
                            Access Portal
                        </button>
                    </div>
                ))}
            </div>

            <p style={{ marginTop: '100px', color: '#86868b', fontSize: '0.85rem', fontWeight: '500', opacity: 0.6 }}>
                UNIFIED LOGISTICS INTERFACE • ENTERPRISE READY
            </p>
        </div>
    );
};

export default RoleSelection;
