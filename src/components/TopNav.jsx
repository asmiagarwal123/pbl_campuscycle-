import React from 'react';
import { useAppContext } from '../context/AppContext';

const TopNav = ({ viewMode, setViewMode }) => {
    const { user } = useAppContext();

    return (
        <nav className="top-nav">
            <div className="nav-left">
                <div className="avatar-container">
                    <img src="https://ui-avatars.com/api/?name=Aaryan&background=0071e3&color=fff" alt="Profile" className="avatar" />
                    {user.isVerified && <span className="verification-badge">✅</span>}
                </div>

                {/* Fix 5: Segmented Control (iOS Style) */}
                <div className="segmented-control">
                    <button
                        className={`segmented-btn ${viewMode === 'grid' ? 'active' : ''}`}
                        onClick={() => setViewMode('grid')}
                    >
                        Grid
                    </button>
                    <button
                        className={`segmented-btn ${viewMode === 'swipe' ? 'active' : ''}`}
                        onClick={() => setViewMode('swipe')}
                    >
                        Swipe
                    </button>
                </div>
            </div>

            <div className="nav-center">
                <h1 className="logo">CampusCycle</h1>
            </div>

            <div className="nav-right">
                <button className="icon-btn">
                    <span className="icon">🔔</span>
                    <span className="dot"></span>
                </button>
            </div>
        </nav>
    );
};

export default TopNav;
