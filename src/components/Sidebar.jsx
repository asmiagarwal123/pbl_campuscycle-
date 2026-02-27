import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Sidebar = () => {
    const { user, logout } = useAppContext();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user) return null;

    const navigation = {
        student: [
            { path: '/dashboard', label: 'Dashboard', icon: '🏠' },
            { path: '/orders', label: 'My Orders & PINs', icon: '📦' },
            { path: '/karma', label: 'Good Karma Hub', icon: '🤝' },
            { path: '/iso', label: 'ISO Board', icon: '🔍' },
      { path: '/store', label: 'Campus Store', icon: '🛒' },
            { path: '/redeem', label: 'Redeem Store', icon: '✨' },
        ],
        ngo: [
            { path: '/ngo', label: 'Impact Hub', icon: '📈' },
            { path: '/ngo/missions', label: 'Missions', icon: '📝' },
            { path: '/ngo/verify', label: 'PIN Verify', icon: '🛡️' },
        ],
        admin: [
            { path: '/admin', label: 'Platform Health', icon: '📊' },
            { path: '/admin/approve', label: 'Approval Queue', icon: '🔍' },
            { path: '/admin/verify', label: 'Logistics Hub', icon: '🛡️' },
        ]
    };

    const currentMenu = navigation[user.role] || [];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div style={{ width: '32px', height: '32px', background: '#0071e3', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: 'white', fontWeight: 'bold' }}>C</span>
                </div>
                <h1 className="logo">CampusCycle <span style={{ fontSize: '0.6rem', color: '#0071e3', verticalAlign: 'top' }}>v6.0</span></h1>
            </div>

            <nav className="sidebar-nav">
                {currentMenu.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
                    >
                        <span className="sidebar-icon">{item.icon}</span>
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer" style={{ padding: '24px', borderTop: '1px solid var(--glass-border)', marginTop: 'auto' }}>
                <div style={{ marginBottom: '12px' }}>
                    <span className="role-badge" style={{
                        background: user.role === 'admin' ? '#fee2e2' : user.role === 'ngo' ? '#f0fdf4' : '#f5f5f7',
                        color: user.role === 'admin' ? '#991b1b' : user.role === 'ngo' ? '#15803d' : '#86868b'
                    }}>
                        {user.role?.toUpperCase()} PORTAL
                    </span>
                    <p style={{ fontSize: '0.75rem', color: '#86868b', marginTop: '4px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</p>
                </div>
                <button
                    className="sidebar-item"
                    style={{ color: '#ff3b30', width: '100%', textAlign: 'left' }}
                    onClick={handleLogout}
                >
                    <span className="sidebar-icon">🚪</span>
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
