import AIInspector from '../components/AIInspector';
import QRScanner from '../components/QRScanner';
import { useAppContext } from '../context/AppContext';

const AdminDashboard = ({ showToast, view: activeTab }) => {

    // Simple routing for Admin portal tabs
    if (activeTab === 'scanner') {
        return <QRScanner showToast={showToast} />;
    }

    if (activeTab === 'inspector') {
        return <AIInspector showToast={showToast} />;
    }

    if (activeTab === 'nodes') {
        return (
            <div className="animate-fade-in">
                <h1 className="section-title">Node Network</h1>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    {[1, 2, 3, 4].map(id => (
                        <div key={id} className="apple-card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                                <h3 style={{ fontWeight: '700' }}>Node #{id}</h3>
                                <span className="role-badge" style={{ background: '#f0fdf4', color: '#15803d' }}>ONLINE</span>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: '#86868b' }}>Capacity: {id * 15}% occupied</p>
                            <div style={{ height: '6px', background: '#f5f5f7', borderRadius: '3px', marginTop: '12px' }}>
                                <div style={{ width: `${id * 15}%`, height: '100%', background: 'var(--primary)' }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (activeTab === 'users') {
        return (
            <div className="animate-fade-in">
                <h1 className="section-title">User Management</h1>
                <div className="apple-card" style={{ padding: '0' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead style={{ background: '#f5f5f7' }}>
                            <tr>
                                <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.8rem' }}>User</th>
                                <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.8rem' }}>Role</th>
                                <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.8rem' }}>Status</th>
                                <th style={{ padding: '16px', textAlign: 'right', fontSize: '0.8rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { name: 'Aaryan student', role: 'Student', status: 'Active' },
                                { name: 'Sunshine NGO', role: 'NGO', status: 'Verified' },
                                { name: 'Hostel Manager', role: 'Admin', status: 'Active' },
                            ].map((row, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid #f5f5f7' }}>
                                    <td style={{ padding: '16px', fontSize: '0.9rem' }}>{row.name}</td>
                                    <td style={{ padding: '16px', fontSize: '0.9rem' }}>{row.role}</td>
                                    <td style={{ padding: '16px', fontSize: '0.9rem' }}>
                                        <span className="role-badge">{row.status}</span>
                                    </td>
                                    <td style={{ padding: '16px', textAlign: 'right' }}>
                                        <button className="btn-apple" style={{ background: '#f5f5f7', color: 'var(--text)', padding: '4px 12px', fontSize: '0.75rem' }}>Edit</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '48px', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                <div>
                    <h1 className="section-title" style={{ marginBottom: '4px' }}>Logistics Hub</h1>
                    <p style={{ color: '#86868b', fontSize: '1.2rem' }}>System Health & Zone R Intercepts</p>
                </div>
                <button
                    className="btn-apple"
                    style={{ background: 'linear-gradient(135deg, #10b981, #059669)', height: 'fit-content' }}
                    onClick={() => {
                        const url = `${window.location.origin}${window.location.pathname}#/shopkeeper`;
                        showToast("WhatsApp Link Generated!", "success");
                        window.open(url, '_blank');
                    }}
                >
                    🚀 Dispatch to Shopkeepers
                </button>
            </header>

            <div className="grid-stats">
                <div className="apple-card stat-card" style={{ borderTop: '4px solid var(--primary)' }}>
                    <span className="stat-icon">📈</span>
                    <span className="stat-label">System GMV</span>
                    <span className="stat-value">₹4.2L</span>
                </div>
                <div className="apple-card stat-card">
                    <span className="stat-icon">👥</span>
                    <span className="stat-label">Active Users</span>
                    <span className="stat-value">2,840</span>
                </div>
                <div className="apple-card stat-card">
                    <span className="stat-icon">🚨</span>
                    <span className="stat-label">Pending Audits</span>
                    <span className="stat-value">4</span>
                </div>
            </div>

            <div style={{ marginTop: '40px' }}>
                <h2 className="sub-title">Recent System Logs</h2>
                <div className="apple-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <p style={{ fontSize: '0.85rem', color: '#ef4444' }}><strong>[CRITICAL]</strong> Node #4 reached pickup threshold. (10 mins ago)</p>
                    <p style={{ fontSize: '0.85rem', color: '#15803d' }}><strong>[RECONCILED]</strong> Node #1 items processed by Sunshine NGO. (2 hours ago)</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}><strong>[USER]</strong> New Student verified (Aaryan student). (5 hours ago)</p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
