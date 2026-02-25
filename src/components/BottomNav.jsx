import React from 'react';
import { useAppContext } from '../context/AppContext';

const BottomNav = () => {
    const { activeTab, setActiveTab } = useAppContext();

    const tabs = [
        { id: 'home', label: 'Home', icon: '🏠' },
        { id: 'my-activity', label: 'Activity', icon: '📋' },
        { id: 'chats', label: 'Chats', icon: '💬' },
        { id: 'scan', label: 'Scan', icon: '📷' },
    ];

    return (
        <nav className="bottom-nav">
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                >
                    <span className="nav-icon">{tab.icon}</span>
                    <span className="nav-label">{tab.label}</span>
                </button>
            ))}
        </nav>
    );
};

export default BottomNav;
