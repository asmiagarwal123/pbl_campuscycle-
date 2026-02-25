import React from 'react';
import { useAppContext } from '../context/AppContext';

const Sidebar = ({ view, setView, role, setRole }) => {
    // Navigation items for each role
    const navigation = {
        student: [
            { id: 'dashboard', label: 'Dashboard', icon: '📊' },
            { id: 'orders', label: 'My Orders', icon: '📦' },
            { id: 'zone-a', label: 'Flash Return', icon: '⚡' },
            { id: 'zone-b', label: 'Thrift Bazaar', icon: '🛍️' },
            { id: 'zone-c', label: 'Good Karma', icon: '🌱' },
            { id: 'redeem', label: 'Redeem Store', icon: '🎁' },
            { id: 'chats', label: 'Chats', icon: '💬' },
            { id: 'otp', label: 'Pickup PIN', icon: '🔑' },
        ],
        ngo: [
            { id: 'dashboard', label: 'Impact Dashboard', icon: '📈' },
            { id: 'audit', label: 'Digital Audit Vault', icon: '📦' },
            { id: 'needs', label: 'Manage Needs', icon: '📝' },
            { id: 'donors', label: 'Top Donors', icon: '🏆' },
        ],
        admin: [
            { id: 'dashboard', label: 'Platform Overview', icon: '🛡️' },
            { id: 'scanner', label: 'Scanner', icon: '📲' },
            { id: 'inspector', label: 'AI Inspector', icon: '🔍' },
            { id: 'nodes', label: 'Node Network', icon: '🏰' },
            { id: 'users', label: 'User Management', icon: '👥' },
        ]
    };

    const currentMenu = navigation[role] || [];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <span style={{ fontSize: '1.5rem' }}>🔄</span>
                <h1 className="logo">CampusCycle</h1>
            </div>

            <nav className="sidebar-nav">
                {currentMenu.map(item => (
                    <button
                        key={item.id}
                        className={`sidebar-item ${view === item.id ? 'active' : ''}`}
                        onClick={() => setView(item.id)}
                    >
                        <span className="sidebar-icon">{item.icon}</span>
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>

            <div style={{ padding: '24px', borderTop: '1px solid var(--glass-border)' }}>
                <div style={{ marginBottom: '12px' }}>
                    <span className="role-badge" style={{
                        background: role === 'admin' ? '#fee2e2' : role === 'ngo' ? '#f0fdf4' : '#f5f5f7',
                        color: role === 'admin' ? '#991b1b' : role === 'ngo' ? '#15803d' : 'var(--text-muted)'
                    }}>
                        {role?.toUpperCase()} PORTAL
                    </span>
                </div>
                <button
                    className="sidebar-item"
                    style={{ color: '#ff3b30' }}
                    onClick={() => {
                        setRole(null);
                        setView('dashboard');
                    }}
                >
                    <span className="sidebar-icon">🚪</span>
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
