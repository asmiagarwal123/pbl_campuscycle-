import React from 'react';
import { ShoppingCart, Bell, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const TopNav = () => {
    const { user } = useAppContext();

    if (!user) return null;

    return (
        <header className="top-nav" style={{
            height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0 32px', background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(20px)',
            borderBottom: '1px solid #e5e7eb', sticky: 'top', top: 0, zIndex: 100
        }}>
            <div className="search-placeholder" style={{ flex: 1, maxWidth: '400px' }}>
                <div style={{ background: '#f5f5f7', padding: '8px 16px', borderRadius: '10px', color: '#86868b', fontSize: '0.9rem' }}>
                    Search CampusCycle...
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ textAlign: 'right', display: 'none', md: 'block' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>{user.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#0071e3' }}>
                        {user.role === 'student' ? `${user.karmaCoins} Karma Coins` : 'Management Active'}
                    </div>
                </div>

                <div className="nav-actions" style={{ display: 'flex', gap: '16px' }}>
                    <button className="nav-icon-btn" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: '#1d1d1f' }}>
                        <Bell size={20} />
                    </button>
                    {user.role === 'student' && (
                        <button className="nav-icon-btn" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: '#1d1d1f' }}>
                            <ShoppingCart size={20} />
                        </button>
                    )}
                    <button className="nav-icon-btn" style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#f5f5f7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1d1d1f' }}>
                        <User size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default TopNav;
