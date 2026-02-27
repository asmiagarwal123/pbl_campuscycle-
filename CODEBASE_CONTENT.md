--- FILE: index.html ---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>CampusCycle v6.0</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>


--- FILE: package.json ---
{
  "name": "ugh",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "firebase": "^12.9.0",
    "lucide-react": "^0.575.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^7.13.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.13.0",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.3",
    "eslint": "^9.13.0",
    "eslint-plugin-react": "^7.37.2",
    "eslint-plugin-react-hooks": "^5.0.0",
    "eslint-plugin-react-refresh": "^0.4.14",
    "globals": "^15.11.0",
    "vite": "^5.4.10"
  }
}


--- FILE: vite.config.js ---
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})


--- FILE: src/main.jsx ---
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AppProvider } from './context/AppContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </React.StrictMode>,
)


--- FILE: src/App.jsx ---
import React, { useState } from 'react'; // <-- Added useState here
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useAppContext, AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';

import StudentDashboard from './views/StudentDashboard';
import NGODashboard from './views/NGODashboard';
import AdminDashboard from './views/AdminDashboard';
import MyOrders from './views/MyOrders';
import ZoneC from './views/ZoneC';
import ISOBoard from './views/ISOBoard';
import RedeemStore from './views/RedeemStore';

// --- Phase 1: The Demo Switcher (Landing Banner) ---
const LandingPage = () => {
  const { loginAsRole, user } = useAppContext();
  const navigate = useNavigate();

  // ✨ NEW: AUTHENTICATION STATES
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [authError, setAuthError] = useState('');

  const handleRoleSelect = (role) => {
    if (role === 'student') {
      setShowLogin(true); // Open the secure login modal for students
    } else {
      // Let NGO and Admin bypass for demo purposes
      loginAsRole(role);
      if (role === 'ngo') navigate('/ngo');
      else if (role === 'admin') navigate('/admin');
    }
  };

  // ✨ NEW: LOGIN VERIFICATION LOGIC
  const handleStudentLogin = (e) => {
    e.preventDefault();
    const emailLower = email.toLowerCase();
    
    // Check if the email belongs to a university
    if (emailLower.endsWith('.edu') || emailLower.endsWith('.edu.in') || emailLower.includes('sit')) {
      loginAsRole('student'); 
      navigate('/dashboard');
    } else {
      setAuthError('Access Denied. Please use a valid university (.edu or .edu.in) email address.');
    }
  };

  // Auto-redirect if already logged in
  if (user) {
    if (user.role === 'student') return <Navigate to="/dashboard" />;
    if (user.role === 'ngo') return <Navigate to="/ngo" />;
    if (user.role === 'admin') return <Navigate to="/admin" />;
  }

  return (
    <div className="landing-screen animate-fade-in" style={{
      minHeight: '100vh', width: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', background: '#fbfbfd', padding: '40px'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <div style={{ display: 'inline-block', background: '#0071e3', color: 'white', padding: '8px 16px', borderRadius: '20px', fontWeight: '700', marginBottom: '24px', letterSpacing: '2px', fontSize: '0.85rem' }}>
          ENTERPRISE LOGISTICS
        </div>
        <h1 style={{ fontSize: '4.5rem', fontWeight: '800', letterSpacing: '-0.05em', color: '#1d1d1f', margin: 0, lineHeight: 1.1 }}>
          CampusCycle <span style={{ color: '#0071e3' }}>v6.0</span>
        </h1>
        <p style={{ color: '#86868b', fontSize: '1.4rem', marginTop: '20px', maxWidth: '600px', margin: '20px auto 0' }}>
          The premier circular economy platform. Select your operational portal.
        </p>
      </div>

      {/* STRICT 3-COLUMN LAYOUT WITH BOTTOM-ALIGNED BUTTONS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', width: '100%', maxWidth: '1200px' }}>

        {/* Student Card */}
        <div className="apple-card hover-lift" onClick={() => handleRoleSelect('student')} style={{
          padding: '48px 40px',
          backgroundImage: 'linear-gradient(rgba(0, 113, 227, 0.4), rgba(0, 0, 0, 0.8)), url("https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white', border: 'none',
          cursor: 'pointer', display: 'flex', flexDirection: 'column', height: '100%',
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '24px' }}>🎓</div>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '16px' }}>Student Portal</h2>
          <p style={{ opacity: 0.9, fontSize: '1.1rem', lineHeight: 1.6 }}>Shop flash deals, declutter items, and track your CO2 impact.</p>
          <div style={{ marginTop: 'auto', paddingTop: '40px' }}>
            <button style={{ width: '100%', padding: '18px', borderRadius: '16px', background: 'white', color: '#0071e3', fontSize: '1.1rem', fontWeight: '800', border: 'none', cursor: 'pointer' }}>
              Access Student
            </button>
          </div>
        </div>

        {/* NGO Card */}
        <div className="apple-card hover-lift" onClick={() => handleRoleSelect('ngo')} style={{
          padding: '48px 40px',
          backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.4), rgba(0, 0, 0, 0.8)), url("https://images.unsplash.com/photo-1559027615-cd99c59633d0?auto=format&fit=crop&q=80&w=800")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white', border: 'none',
          cursor: 'pointer', display: 'flex', flexDirection: 'column', height: '100%',
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '24px' }}>🤝</div>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '16px' }}>NGO Portal</h2>
          <p style={{ opacity: 0.9, fontSize: '1.1rem', lineHeight: 1.6 }}>Coordinate missions, verify donations, and manage logistics.</p>
          <div style={{ marginTop: 'auto', paddingTop: '40px' }}>
            <button style={{ width: '100%', padding: '18px', borderRadius: '16px', background: 'white', color: '#10b981', fontSize: '1.1rem', fontWeight: '800', border: 'none', cursor: 'pointer' }}>
              Access NGO
            </button>
          </div>
        </div>

        {/* Admin Card */}
        <div className="apple-card hover-lift" onClick={() => handleRoleSelect('admin')} style={{
          padding: '48px 40px',
          backgroundImage: 'linear-gradient(rgba(29, 29, 31, 0.4), rgba(0, 0, 0, 0.8)), url("https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white', border: 'none',
          cursor: 'pointer', display: 'flex', flexDirection: 'column', height: '100%',
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '24px' }}>🛡️</div>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '16px' }}>Admin Portal</h2>
          <p style={{ opacity: 0.9, fontSize: '1.1rem', lineHeight: 1.6 }}>Verify listings, approve missions, and monitor ecosystem health.</p>
          <div style={{ marginTop: 'auto', paddingTop: '40px' }}>
            <button style={{ width: '100%', padding: '18px', borderRadius: '16px', background: 'white', color: '#1d1d1f', fontSize: '1.1rem', fontWeight: '800', border: 'none', cursor: 'pointer' }}>
              Access Admin
            </button>
          </div>
        </div>

      </div>

      {/* ✨ NEW: THE SECURE .EDU LOGIN MODAL ✨ */}
      {showLogin && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="animate-scale-in apple-card" style={{ background: 'white', padding: '48px', width: '100%', maxWidth: '420px', borderRadius: '24px', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
            <button onClick={() => {setShowLogin(false); setAuthError(''); setEmail('');}} style={{ position: 'absolute', top: '24px', right: '24px', background: '#f5f5f7', border: 'none', fontSize: '1.2rem', cursor: 'pointer', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#86868b' }}>✕</button>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔐</div>
            <h2 style={{ margin: '0 0 8px 0', fontSize: '1.8rem', fontWeight: '800', color: '#1d1d1f' }}>Student SSO</h2>
            <p style={{ color: '#86868b', marginBottom: '32px', fontSize: '0.95rem', lineHeight: '1.5' }}>CampusCycle is a closed ecosystem. Please authenticate with your university email.</p>
            
            <form onSubmit={handleStudentLogin}>
              <input 
                type="email" 
                placeholder="name@sit.edu.in" 
                required 
                value={email}
                onChange={(e) => { setEmail(e.target.value); setAuthError(''); }}
                style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none', marginBottom: '16px' }}
              />
              {authError && <div style={{ background: '#fef2f2', color: '#dc2626', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', margin: '0 0 20px 0', fontWeight: '600', border: '1px solid #fee2e2' }}>{authError}</div>}
              <button type="submit" style={{ width: '100%', padding: '16px', borderRadius: '12px', background: '#0071e3', color: 'white', fontWeight: '800', border: 'none', cursor: 'pointer', fontSize: '1.1rem', boxShadow: '0 4px 12px rgba(0, 113, 227, 0.3)' }}>
                Verify & Enter
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

// --- Portal Shell Wrapper ---
const PortalShell = ({ children, roleRequired }) => {
  const { user } = useAppContext();

  if (!user) return <Navigate to="/" />;
  if (user.role !== roleRequired) return <Navigate to="/" />;

  return (
    <div className="app-container dashboard-container">
      <Sidebar />
      <main className="main-content">
        {user.role === 'student' && <TopNav />}
        {children}
      </main>
    </div>
  );
};

// --- App Root ---
const AppContent = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      {/* Student Portal */}
      <Route path="/dashboard" element={<PortalShell roleRequired="student"><StudentDashboard /></PortalShell>} />
      <Route path="/orders" element={<PortalShell roleRequired="student"><MyOrders /></PortalShell>} />
      <Route path="/karma" element={<PortalShell roleRequired="student"><ZoneC /></PortalShell>} />
      <Route path="/iso" element={<PortalShell roleRequired="student"><ISOBoard /></PortalShell>} />
      <Route path="/redeem" element={<PortalShell roleRequired="student"><RedeemStore /></PortalShell>} />

      {/* Compatibility Aliases */}
      <Route path="/zone-a" element={<Navigate to="/dashboard" />} />
      <Route path="/zone-b" element={<Navigate to="/dashboard" />} />
      <Route path="/zone-c" element={<Navigate to="/karma" />} />

      {/* NGO Portal */}
      <Route path="/ngo" element={<PortalShell roleRequired="ngo"><NGODashboard currentView="dashboard" /></PortalShell>} />
      <Route path="/ngo/missions" element={<PortalShell roleRequired="ngo"><NGODashboard currentView="needs" /></PortalShell>} />
      <Route path="/ngo/verify" element={<PortalShell roleRequired="ngo"><NGODashboard currentView="scanner" /></PortalShell>} />

      {/* Admin Portal */}
      <Route path="/admin" element={<PortalShell roleRequired="admin"><AdminDashboard view="dashboard" /></PortalShell>} />
      <Route path="/admin/approve" element={<PortalShell roleRequired="admin"><AdminDashboard view="inspector" /></PortalShell>} />
      <Route path="/admin/verify" element={<PortalShell roleRequired="admin"><AdminDashboard view="scanner" /></PortalShell>} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

const App = () => (
  <AppProvider>
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  </AppProvider>
);

export default App;

--- FILE: src/App.css ---
/* NGO Dashboard v5.1 - Performance Grid Shell & Thinking UI */

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

.app-container,
.dashboard-container {
    display: grid;
    grid-template-columns: 280px 1fr;
    height: 100vh;
    width: 100%;
    overflow: hidden;
    background: #f8fafc;
    font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
}

.sidebar {
    background: white;
    border-right: 1px solid #e2e8f0;
    display: flex;
    flex-direction: column;
    padding: 32px 16px;
    height: 100%;
}

.sidebar-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 16px 40px;
    color: #0071e3;
}

.sidebar-nav {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
}

.nav-btn {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 12px;
    color: #64748b;
    font-weight: 600;
    border: none;
    background: transparent;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    text-align: left;
    width: 100%;
}

.nav-btn:hover {
    background: #f1f5f9;
    color: #1e293b;
}

.nav-btn.active {
    background: #f1f5f9;
    color: #0071e3;
}

.main-content {
    padding: 40px 60px;
    overflow-y: auto;
    height: 100%;
    position: relative;
    scroll-behavior: smooth;
}

/* Typography & Headers */
.dash-title {
    font-size: 2.2rem;
    font-weight: 800;
    color: #1e293b;
    letter-spacing: -0.04em;
    margin-bottom: 8px;
}

.dash-subtitle {
    color: #64748b;
    font-size: 1.1rem;
    margin-bottom: 40px;
}

/* Metrics Dashboard */
.metrics-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
    margin-bottom: 40px;
}

.metric-box {
    padding: 24px;
    display: flex;
    align-items: center;
    gap: 20px;
    border: 1px solid #e2e8f0;
}

.metric-icon {
    width: 56px;
    height: 56px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.metric-lbl {
    display: block;
    font-size: 0.8rem;
    font-weight: 700;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.metric-val {
    display: block;
    font-size: 1.6rem;
    font-weight: 800;
    color: #1e293b;
}

/* Interactive Map Panel */
.panel {
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 20px;
    overflow: hidden;
}

.panel-header {
    padding: 24px;
    border-bottom: 1px solid #e2e8f0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.panel-header h3 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 700;
}

.map-viewport {
    height: 440px;
    background: #f1f5f9;
    position: relative;
    overflow: hidden;
}

.map-grid {
    width: 100%;
    height: 100%;
    background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
    background-size: 32px 32px;
}

.map-overlay {
    position: absolute;
    inset: 0;
}

.svg-edge {
    fill: none;
    stroke: #0071e3;
    stroke-width: 4;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.edge-drawing {
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
    animation: dash 1.5s ease-in-out forwards;
}

.edge-active {
    stroke-dasharray: 8, 4;
    animation: flow 20s linear infinite;
}

@keyframes dash {
    to {
        stroke-dashoffset: 0;
    }
}

@keyframes flow {
    from {
        stroke-dashoffset: 0;
    }

    to {
        stroke-dashoffset: 1000;
    }
}

.node {
    position: absolute;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.node-dot {
    width: 14px;
    height: 14px;
    background: #0071e3;
    border: 3px solid white;
    border-radius: 50%;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.node-lbl {
    margin-top: 8px;
    background: white;
    padding: 4px 10px;
    border-radius: 8px;
    font-size: 0.75rem;
    font-weight: 700;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.pulse::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 4px solid #0071e3;
    animation: pulse-eff 2s infinite;
}

@keyframes pulse-eff {
    0% {
        transform: scale(1);
        opacity: 0.8;
    }

    100% {
        transform: scale(2.5);
        opacity: 0;
    }
}

/* Campaign Cards Grid */
.needs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 24px;
}

.campaign-card {
    padding: 24px;
    border: 1px solid #e2e8f0;
}

.campaign-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
}

.card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
}

.badge-urgency {
    font-size: 0.7rem;
    font-weight: 800;
    text-transform: uppercase;
    padding: 4px 10px;
    border-radius: 20px;
}

.badge-urgency.critical {
    background: #fee2e2;
    color: #dc2626;
}

.badge-urgency.high {
    background: #fef2f2;
    color: #ef4444;
}

.badge-urgency.medium {
    background: #fffbeb;
    color: #d97706;
}

.trash-btn {
    background: transparent;
    border: none;
    color: #94a3b8;
    cursor: pointer;
    transition: color 0.2s;
}

.trash-btn:hover {
    color: #ef4444;
}

.card-lbl {
    font-size: 1.4rem;
    font-weight: 700;
    margin: 0 0 4px 0;
    color: #1e293b;
}

.card-ngo {
    color: #64748b;
    font-size: 0.9rem;
    margin-bottom: 24px;
}

/* Progress Elements */
.progress-bar {
    height: 8px;
    background: #f1f5f9;
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 12px;
}

.progress-fill {
    height: 100%;
    background: #0071e3;
    transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.progress-details {
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    font-weight: 700;
    color: #1e293b;
}

.tab-switcher {
    display: flex;
    background: #f1f5f9;
    padding: 4px;
    border-radius: 12px;
    width: fit-content;
    margin-bottom: 32px;
}

.tab-btn {
    border: none;
    background: transparent;
    padding: 8px 20px;
    border-radius: 10px;
    color: #64748b;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
}

.tab-btn.active {
    background: white;
    color: #1e293b;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

/* Donor CRM Styles */
.donor-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
}

.donor-card {
    padding: 40px;
    text-align: center;
}

.donor-initials {
    width: 80px;
    height: 80px;
    background: #f1f5f9;
    border: 3px solid #e2e8f0;
    border-radius: 50%;
    font-size: 2rem;
    font-weight: 800;
    color: #0071e3;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
}

.donor-name {
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 4px;
}

.donor-rank {
    font-size: 0.85rem;
    font-weight: 700;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 1px;
}

/* Global UI System */
.btn-primary {
    background: #0071e3;
    color: white;
    border: none;
    padding: 12px 28px;
    border-radius: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.btn-primary:active {
    transform: scale(0.96);
}

.btn-primary:disabled {
    opacity: 0.7;
    cursor: not-allowed;
}

.btn-secondary {
    background: #f1f5f9;
    color: #1e293b;
    border: none;
    width: 100%;
    padding: 12px;
    border-radius: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
}

.btn-secondary:disabled {
    color: #94a3b8;
    cursor: default;
}

.apple-card {
    background: white;
    border-radius: 20px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Animations - System Transitions */
.animate-fade-in {
    animation: fadeIn 0.4s ease-out forwards;
}

.animate-slide-up {
    animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-scale-in {
    animation: scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes slideInRight {
    from {
        transform: translateX(100%);
    }

    to {
        transform: translateX(0);
    }
}

/* Sidebar & Navigation Fixes */
.sidebar-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 16px 40px;
}

.logo {
    font-size: 1.5rem;
    font-weight: 800;
    letter-spacing: -0.02em;
}

.sidebar-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 12px;
    color: #64748b;
    font-weight: 600;
    border: none;
    background: transparent;
    cursor: pointer;
    transition: all 0.2s;
    text-align: left;
    width: 100%;
    font-family: inherit;
}

.sidebar-item:hover,
.sidebar-item.active {
    background: #f1f5f9;
    color: #0071e3;
}

.sidebar-icon {
    font-size: 1.2rem;
}

.role-badge {
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.05em;
}

/* Modal UI System */
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2000;
    padding: 20px;
}

.modal-card {
    background: white;
    padding: 40px;
    border-radius: 28px;
    width: 100%;
    max-width: 440px;
    position: relative;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    animation: scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    text-align: center;
}

.modal-title {
    font-size: 1.8rem;
    font-weight: 800;
    margin-bottom: 12px;
    letter-spacing: -0.02em;
}

.modal-desc {
    color: #86868b;
    margin-bottom: 32px;
    line-height: 1.5;
}

.success-icon {
    width: 64px;
    height: 64px;
    background: #f0fdf4;
    color: #10b981;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    margin: 0 auto 24px;
}

/* Student Profile & Wallet UI */
.wallet-pill {
    display: flex;
    background: white;
    border-radius: 40px;
    padding: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
    width: fit-content;
    gap: 16px;
    margin-bottom: 48px;
}

.pill-side {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 24px;
    background: #f8fafc;
    border-radius: 32px;
}

.pill-value {
    font-size: 1.4rem;
    font-weight: 800;
    color: #1d1d1f;
}

.pill-btn {
    padding: 8px 16px;
    background: #0071e3;
    color: white;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 700;
    border: none;
    cursor: pointer;
}

.section-title {
    font-size: 2.2rem;
    font-weight: 800;
    letter-spacing: -0.04em;
    margin-bottom: 12px;
}

/* Circular Impact Chart */
.circular-chart {
    display: block;
    margin: 10px auto;
    max-width: 100%;
}

.circle-bg {
    fill: none;
    stroke: #333;
    stroke-width: 2.5;
}

.circle {
    fill: none;
    stroke: #10b981;
    stroke-width: 2.5;
    stroke-linecap: round;
    animation: progress 1s ease-out forwards;
}

@keyframes progress {
    0% {
        stroke-dasharray: 0 100;
    }
}

.percentage {
    fill: white;
    font-family: inherit;
    font-size: 0.5rem;
    text-anchor: middle;
    font-weight: 800;
}

/* Action Grid UI */
.action-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 24px;
}

.action-card {
    padding: 40px 32px;
    text-align: center;
    cursor: pointer;
    background: white;
    border: 1px solid rgba(0, 0, 0, 0.05);
    transition: all 0.3s;
}

.action-card:hover {
    transform: translateY(-8px);
    border-color: #0071e3;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
}

.action-icon {
    font-size: 2.5rem;
    display: block;
    margin-bottom: 16px;
}

.action-title {
    font-weight: 700;
    font-size: 1.1rem;
    color: #1d1d1f;
}

/* Form Elements */
.form-input {
    width: 100%;
    padding: 14px;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    background: #f8fafc;
    margin-bottom: 20px;
    font-size: 1rem;
    outline: none;
}

.checkbox-group {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 24px;
    color: #64748b;
    font-size: 0.9rem;
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes scaleIn {
    from {
        opacity: 0;
        transform: scale(0.95);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

/* Modals */
.overlay {
    position: fixed;
    inset: 0;
    background: rgba(30, 41, 59, 0.5);
    /* Slate 800 with 50% opacity */
    backdrop-filter: blur(12px);
    z-index: 2000;
    display: flex;
    align-items: center;
    justify-content: center;
}

.modal-box {
    background: white;
    padding: 40px;
    border-radius: 28px;
    width: 90%;
    max-width: 480px;
    position: relative;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

.inp {
    width: 100%;
    padding: 14px;
    border-radius: 14px;
    border: 1px solid #e2e8f0;
    background: #f8fafc;
    font-size: 1rem;
    outline: none;
}

.label {
    display: block;
    margin-bottom: 10px;
    font-size: 0.95rem;
    font-weight: 600;
    color: #1e293b;
}

/* Toast Notifications */
.toast-container {
    position: fixed;
    top: 24px;
    right: 24px;
    z-index: 3000;
}

.toast-content {
    background: #1e293b;
    color: white;
    padding: 16px 24px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: 600;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

--- FILE: src/index.css ---
:root {
  --font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
  --primary: #0071e3;
  --primary-hover: #0077ed;
  --secondary: #86868b;
  --accent: #10b981;
  --background: #fbfbfd;
  --surface: #ffffff;
  --text: #1d1d1f;
  --text-muted: #86868b;
  --glass: rgba(255, 255, 255, 0.7);
  --glass-border: rgba(255, 255, 255, 0.4);
  --glass-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
  --shadow-premium: 0 10px 40px -10px rgba(0, 0, 0, 0.1);
  --shadow-hover: 0 20px 60px -15px rgba(0, 0, 0, 0.15);

  --apple-blue: #0071e3;
  --apple-green: #34c759;
  --apple-red: #ff3b30;
  --apple-indigo: #5856d6;

  --zone-a: #ff3b30;
  --zone-b: #007aff;
  --zone-c: #34c759;
}

body {
  margin: 0;
  font-family: var(--font-family);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: var(--background);
  color: var(--text);
  line-height: 1.47059;
  font-weight: 400;
  letter-spacing: -0.022em;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  -webkit-font-smoothing: antialiased;
}

body {
  min-height: 100vh;
  background-color: var(--background);
}

#root {
  min-height: 100vh;
  display: flex;
}

.app-container {
  display: flex;
  width: 100vw;
  height: 100vh;
  /* Locks app to screen height */
  overflow: hidden;
  /* Prevents the whole page from scrolling */
  background-color: var(--background);
}

/* Sidebar Restoration */
.sidebar {
  width: 280px;
  height: 100vh;
  background: white;
  border-right: 1px solid var(--glass-border);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  /* Prevents sidebar from squishing */
  padding: 32px 16px;
  z-index: 100;
}

.sidebar-header {
  padding: 32px 24px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.sidebar-nav {
  flex: 1;
  padding: 0 12px;
}

.sidebar-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 10px;
  text-decoration: none;
  color: var(--text);
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 4px;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  border: none;
  background: transparent;
  width: 100%;
  text-align: left;
}

.sidebar-item:hover {
  background: #f5f5f7;
}

.sidebar-item.active {
  background: #f5f5f7;
  color: var(--primary);
}

.sidebar-icon {
  font-size: 1.1rem;
  width: 24px;
  text-align: center;
}

/* Main Content Restoration */
.main-content {
  flex: 1;
  height: 100vh;
  overflow-y: auto;
  /* ONLY the right side scrolls */
  padding: 40px 80px;
  background: #fbfbfd;
  scroll-behavior: smooth;
}

/* Components */
.apple-card {
  background: var(--surface);
  border-radius: 20px;
  padding: 24px;
  box-shadow: var(--shadow);
  transition: transform 0.3s cubic-bezier(0, 0, 0.5, 1);
}

.apple-card:hover {
  transform: scale(1.01);
}

.stat-card {
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stat-icon {
  font-size: 2.5rem;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
}

.stat-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.btn-apple {
  padding: 12px 24px;
  border-radius: 980px;
  font-size: 17px;
  line-height: 1.17648;
  font-weight: 400;
  letter-spacing: -.022em;
  background: var(--primary);
  color: #fff;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-apple:hover {
  background: var(--primary-hover);
  opacity: 0.9;
}

.role-badge {
  padding: 4px 12px;
  border-radius: 980px;
  font-size: 0.75rem;
  font-weight: 600;
  background: #f5f5f7;
  color: var(--text-muted);
}

/* Grid Layouts */
.grid-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

/* Typography */
.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 32px;
  letter-spacing: -0.04em;
}

.sub-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}


/* Student v4.0 Layout Refactored for Website */
.top-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 40px;
  background: var(--surface);
  border-bottom: 1px solid var(--glass-border);
  margin-bottom: 32px;
}

.avatar-container {
  position: relative;
  width: 40px;
  height: 40px;
}

.avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.verification-badge {
  position: absolute;
  bottom: -4px;
  right: -4px;
  font-size: 12px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.icon-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  position: relative;
  cursor: pointer;
}

.dot {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 8px;
  height: 8px;
  background: var(--zone-a);
  border-radius: 50%;
  border: 2px solid white;
}

/* Wallet Pill */
.wallet-pill {
  display: flex;
  background: #f5f5f7;
  border-radius: 980px;
  margin: 0 40px 32px;
  padding: 6px;
  gap: 12px;
  max-width: 600px;
}

.pill-side {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background: white;
  border-radius: 980px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.pill-value {
  font-weight: 700;
  font-size: 1.1rem;
}

.pill-btn {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--primary);
  background: none;
  border: none;
  cursor: pointer;
}

/* Hero Section */
.hero-section {
  padding: 0 40px 40px;
  background: white;
}

.impact-card {
  background: linear-gradient(135deg, #fbfbfd 0%, #f5f5f7 100%);
  border-radius: 24px;
  padding: 32px;
  display: flex;
  align-items: center;
  gap: 40px;
}

.ring-container {
  position: relative;
  width: 120px;
  height: 120px;
}

.impact-stats {
  flex: 1;
  display: flex;
  gap: 48px;
  align-items: flex-end;
}

.stat-row {
  display: flex;
  flex-direction: column;
}

.stat-num {
  font-size: 1.5rem;
  font-weight: 700;
}

.stat-desc {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.btn-boost {
  margin-top: 0;
  white-space: nowrap;
}

/* Action Grid */
.action-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  padding: 0 40px 40px;
}

.action-card {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  height: 180px;
  justify-content: space-between;
}

.action-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
}

.action-icon {
  font-size: 2.5rem;
}

.action-title {
  font-weight: 700;
  font-size: 1.1rem;
  line-height: 1.2;
}

/* Hide Bottom Nav */
.bottom-nav {
  display: none !important;
}

/* NGO v4.0 Layout */
.ngo-container {
  padding: 40px;
  max-width: 1400px;
  margin: 0 auto;
}

.ngo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  padding: 12px 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 16px;
}

.logo-box {
  width: 48px;
  height: 48px;
  background: var(--zone-c);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.verified-badge {
  font-size: 0.8rem;
  background: #dcfce7;
  color: #15803d;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 600;
  display: inline-block;
  margin-top: 4px;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 20px;
}

.status-toggle {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
  padding: 10px 20px;
  border-radius: 20px;
  background: #fee2e2;
  color: #dc2626;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.status-toggle.online {
  background: #dcfce7;
  color: #15803d;
}

.status-toggle .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}

/* Impact Pulse Metrics */
.impact-pulse {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 40px;
}

.metric-card {
  background: white;
  padding: 24px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
  border: 1px solid var(--glass-border);
}

.metric-card.highlight {
  background: #f3f0ff;
  border-color: #d8b4fe;
}

.icon-circle {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.bg-orange {
  background: #f97316;
}

.bg-green {
  background: #16a34a;
}

.bg-blue {
  background: #2563eb;
}

.bg-purple {
  background: #9333ea;
}

.metric-card h3 {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
}

.metric-card p {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin: 0;
}

.optimize-btn {
  background: #9333ea;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
}

/* Logistics Grid */
.main-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 32px;
  min-height: 600px;
}

.panel {
  background: white;
  border-radius: 24px;
  border: 1px solid var(--glass-border);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.panel-header {
  padding: 24px;
  border-bottom: 1px solid var(--glass-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.live-tag {
  font-size: 0.75rem;
  font-weight: 700;
  color: #dc2626;
  display: flex;
  align-items: center;
  gap: 6px;
}

.live-tag::before {
  content: "";
  width: 6px;
  height: 6px;
  background: currentColor;
  border-radius: 50%;
  animation: pulse-red 1.5s infinite;
}

/* Map Mockup */
.map-container {
  position: relative;
  flex: 1;
  background: #f1f5f9;
  overflow: hidden;
}

.map-bg {
  width: 100%;
  height: 100%;
  background-image:
    linear-gradient(#e2e8f0 1px, transparent 1px),
    linear-gradient(90deg, #e2e8f0 1px, transparent 1px);
  background-size: 40px 40px;
  opacity: 0.4;
}

.map-pin {
  position: absolute;
  transform: translate(-50%, -100%);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 10;
}

.pin-head {
  width: 32px;
  height: 32px;
  background: #94a3b8;
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: all 0.3s;
}

.pin-head svg,
.pin-head span {
  transform: rotate(45deg);
}

.pin-ready .pin-head {
  background: var(--zone-c);
}

.pin-pulse {
  position: absolute;
  top: -4px;
  left: -4px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--zone-c);
  opacity: 0;
  z-index: -1;
}

.pin-ready .pin-pulse {
  animation: pulse-ring 2s infinite;
}

.pin-label {
  background: white;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-top: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  white-space: nowrap;
}

/* Wishlist Table */
.wishlist-table {
  width: 100%;
  border-collapse: collapse;
}

.wishlist-table th {
  text-align: left;
  padding: 16px 24px;
  background: #f8fafc;
  color: var(--text-muted);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.wishlist-table td {
  padding: 20px 24px;
  border-bottom: 1px solid var(--glass-border);
}

.drive-info strong {
  display: block;
  font-size: 1rem;
  margin-bottom: 2px;
}

.drive-info small {
  color: var(--text-muted);
}

.progress-container {
  width: 100%;
}

.progress-bar-bg {
  height: 8px;
  background: #f1f5f9;
  border-radius: 4px;
  margin-bottom: 8px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--zone-c);
  border-radius: 4px;
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.badge {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 700;
}

.badge.high {
  background: #fee2e2;
  color: #dc2626;
}

.badge.medium {
  background: #fef3c7;
  color: #d97706;
}

.badge.low {
  background: #f5f5f7;
  color: var(--text-muted);
}

/* Animations */
@keyframes pulse-red {
  0% {
    transform: scale(1);
    opacity: 1;
  }

  50% {
    transform: scale(1.5);
    opacity: 0.4;
  }

  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes pulse-ring {
  0% {
    transform: scale(0.6);
    opacity: 0.6;
  }

  100% {
    transform: scale(1.8);
    opacity: 0;
  }
}

/* NGO v4.1 Refinements */
.text-purple {
  color: #9333ea;
}

.badge.success {
  background: #dcfce7;
  color: #15803d;
}

.btn-text {
  background: none;
  border: none;
  padding: 0;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
}

.icon-btn {
  background: #f1f5f9;
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.icon-btn:hover {
  background: #e2e8f0;
}

/* Volunteer Toggle */
.btn-sm {
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-sm.active {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

/* Fix for main-content padding when sidebar is visible */
.app-container {
  display: flex;
  height: 100vh;
}

.sidebar {
  width: 280px;
  height: 100%;
  background: white;
  border-right: 1px solid var(--glass-border);
  display: flex;
  flex-direction: column;
}


/* NGO v4.2 Master Refinements */
.toggle-group {
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.05);
}

.toggle-btn {
  font-size: 0.85rem;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.toggle-btn.active {
  color: var(--zone-c);
}

.metric-card.highlight {
  border: 1px solid var(--glass-border);
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.text-center {
  text-align: center;
}

.badge.danger {
  border: 1px solid #fecaca;
}

/* Story Stamp Button Style override */
.btn-apple {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* --- APP v4.5 MODAL SYSTEM --- */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  animation: fadeIn 0.3s ease-out;
}

.modal-card {
  background: white;
  width: 100%;
  max-width: 420px;
  border-radius: 28px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  position: relative;
  animation: modalSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalSlideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.success-icon {
  width: 80px;
  height: 80px;
  background: #f0fdf4;
  color: #22c55e;
  font-size: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin: 0 auto 24px;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 8px;
  color: var(--text);
}

.modal-desc {
  color: var(--text-muted);
  margin-bottom: 32px;
  font-size: 1rem;
  line-height: 1.5;
}

/* Segmented Control (iOS Style) */
.segmented-control {
  background: #f0f0f2;
  border-radius: 12px;
  padding: 3px;
  display: inline-flex;
  gap: 2px;
  margin-left: 20px;
}

.segmented-btn {
  padding: 6px 18px;
  border-radius: 9px;
  border: none;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  background: transparent;
  color: var(--text-muted);
}

.segmented-btn.active {
  background: white;
  color: var(--primary);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

/* Ticket Modal (Physical Ticket Aesthetic) */
.ticket-container {
  background: white;
  padding: 40px;
  border: 4px dashed #f5f5f7;
  border-radius: 24px;
  position: relative;
  text-align: center;
  max-width: 100%;
  margin: 0 auto;
  background-image:
    radial-gradient(circle at 0 50%, transparent 15px, white 16px),
    radial-gradient(circle at 100% 50%, transparent 15px, white 16px);
  background-size: 100% 100%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.ticket-code {
  font-family: 'SF Mono', SFMono-Regular, ui-monospace, Menlo, monospace;
  font-size: 2.8rem;
  font-weight: 800;
  color: var(--primary);
  letter-spacing: 4px;
  margin: 24px 0;
  padding: 16px;
  background: #f8fafc;
  border-radius: 16px;
}

.ticket-name {
  font-size: 1.25rem;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--text);
  margin-bottom: 8px;
}

/* Forms */
.form-input {
  width: 100%;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #d2d2d7;
  font-size: 1rem;
  margin: 8px 0 20px 0;
  outline: none;
  text-align: left;
}

.form-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgba(0, 113, 227, 0.1);
}

.checkbox-group {
  display: flex;
  align-items: center;
  gap: 12px;
  text-align: left;
  margin-bottom: 32px;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.checkbox-group input {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

/* Toast System */
.toast-container {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 10000;
  animation: slideInRight 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.toast-content {
  background: white;
  padding: 16px 24px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
  font-size: 0.95rem;
}

.toast-container.success {
  color: #166534;
  border-left: 4px solid #166534;
}

.toast-container.error {
  color: #991b1b;
  border-left: 4px solid #991b1b;
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }

  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Local Dashboard Refinements */
.ngo-sidebar {
  width: 280px;
  background: white;
  border-right: 1px solid #f1f5f9;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ngo-sidebar-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  color: #64748b;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
  background: transparent;
  width: 100%;
}

.ngo-sidebar-item:hover {
  background: #f8fafc;
  color: #1e293b;
}

.ngo-sidebar-item.active {
  background: #f1f5f9;
  color: var(--primary);
}

.ngo-layout {
  display: flex;
  min-height: 100vh;
  background: #f8fafc;
  width: 100%;
}

.ngo-main {
  flex: 1;
  padding: 48px;
  overflow-y: auto;
}

/* Modal Internal */
.modal-local-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.modal-local-card {
  background: white;
  padding: 32px;
  border-radius: 24px;
  max-width: 480px;
  width: 90%;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
}

--- FILE: src/context/AppContext.jsx ---
import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage('cc_v7_user', null);

  const [items, setItems] = useLocalStorage('cc_v7_items', [
    { id: 'it_101', title: 'Omega First-Year Mini Drafter (Official)', price: 450, type: 'flash', status: 'ACTIVE', condition: 'Like New', proofOfBill: true, returnDeadline: '2026-03-05', image: 'https://images.unsplash.com/photo-1620023419086-45ef42306d15?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_102', title: 'SIT Laboratory Coat (Size L)', price: 200, type: 'thrift', status: 'ACTIVE', condition: 'Good', proofOfBill: false, image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_103', title: 'Basic Electrical Engineering (Mittle & Mittal)', price: 300, type: 'flash', status: 'ACTIVE', condition: 'Like New', proofOfBill: true, returnDeadline: '2026-03-10', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_104', title: 'TI-36X Pro Engineering Calculator', price: 1500, type: 'thrift', status: 'ACTIVE', condition: 'Excellent', proofOfBill: true, image: 'https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_105', title: 'Engineering Graphics Workbook (Unused)', price: 150, type: 'flash', status: 'ACTIVE', condition: 'New', proofOfBill: false, returnDeadline: '2026-03-01', image: 'https://images.unsplash.com/photo-1603484477859-abe6a73f9366?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_106', title: 'Philips 20W Pedestal Fan (Hostel)', price: 800, type: 'thrift', status: 'ACTIVE', condition: 'Good', proofOfBill: false, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_107', title: 'Digital Multimeter (MAS830L)', price: 400, type: 'thrift', status: 'ACTIVE', condition: 'Good', proofOfBill: true, image: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_108', title: 'C Programming for Problem Solving (Balagurusamy)', price: 250, type: 'flash', status: 'PENDING_ADMIN', condition: 'Fair', proofOfBill: false, returnDeadline: '2026-03-15', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=400' }
  ]);

  const [missions, setMissions] = useLocalStorage('cc_v7_missions', [
    { id: 'miss_1', ngoName: 'SIT Robin Hood Army', title: 'Excess Hostel Meal Distribution', target: 50, collected: 42, status: 'ACTIVE', lat: 17.3850, lng: 78.4867 },
    { id: 'miss_2', ngoName: 'Hyderabad Youth Drive', title: 'Lake Cleaning Volunteer Drive', target: 30, collected: 12, status: 'ACTIVE', lat: 17.4200, lng: 78.4500 },
    { id: 'miss_3', ngoName: 'Goonj Hyderabad Chapter', title: 'Engineering Textbook Donation', target: 150, collected: 142, status: 'ACTIVE', lat: 17.4500, lng: 78.4000 },
    { id: 'miss_4', ngoName: 'SIT Volunteers Group', title: 'Winter Blanket Drive (Nampally)', target: 25, collected: 0, status: 'PENDING_ADMIN', lat: 17.4000, lng: 78.4800 }
  ]);

  const [orders, setOrders] = useLocalStorage('cc_v7_orders', []);
  const [requests, setRequests] = useLocalStorage('cc_v7_requests', [
    { id: 'req_1', userId: 'u_1', userName: 'Arjun K.', title: 'Mini Drafter & Board for EG Exam', status: 'OPEN', timestamp: Date.now() - 7200000 },
    { id: 'req_2', userId: 'u_2', userName: 'Anjali P.', title: 'Extension Board (Min 4 Sockets)', status: 'OPEN', timestamp: Date.now() - 18000000 }
  ]);

  const loginAsRole = (role) => {
    const newUser = {
      id: `u_${role}_${Date.now()}`,
      role: role,
      karmaCoins: 350,
      volunteerHours: 12,
      co2Saved: 12.5,
      campusRank: 42,
      name: role.charAt(0).toUpperCase() + role.slice(1) + " Demo"
    };
    setUser(newUser);
  };

  const logout = () => setUser(null);

  const createItem = (itemData) => {
    const newItem = {
      id: `it_${Date.now()}`,
      ...itemData,
      status: 'PENDING_ADMIN',
      sellerId: user?.id,
      image: itemData.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400'
    };
    setItems(prev => [...prev, newItem]);
    return newItem;
  };

  const createMission = (missionData) => {
    const newMission = {
      id: `miss_${Date.now()}`,
      ...missionData,
      collected: 0,
      status: 'PENDING_ADMIN'
    };
    setMissions(prev => [...prev, newMission]);
    return newMission;
  };

  const createRequest = (title) => {
    if (!user) return;
    const newRequest = {
      id: `req_${Date.now()}`,
      userId: user.id,
      userName: user.name,
      title: title,
      status: 'OPEN',
      timestamp: Date.now()
    };
    setRequests(prev => [...prev, newRequest]);
  };

  const checkout = (cartItems, paymentMode) => {
    const batchPin = Math.floor(1000 + Math.random() * 9000).toString();
    const batchId = `batch_${Date.now()}`;
    const reservationExpiry = Date.now() + 24 * 60 * 60 * 1000;

    const newOrders = cartItems.map(item => ({
      id: `ord_${Math.random().toString(36).substr(2, 9)}`,
      batchId,
      itemId: item.id,
      buyerId: user?.id,
      pin: batchPin,
      status: 'PENDING_HANDOVER',
      paymentMode,
      reservationExpiry
    }));

    setOrders(prev => [...prev, ...newOrders]);
    const itemIds = cartItems.map(i => i.id);
    setItems(prev => prev.map(i => itemIds.includes(i.id) ? { ...i, status: 'RESERVED' } : i));
    return { batchPin, batchId };
  };

  const verifyPin = (pinValue) => {
    const matchingOrders = orders.filter(o => o.pin === pinValue && o.status === 'PENDING_HANDOVER');
    if (matchingOrders.length === 0) return false;

    const orderIds = matchingOrders.map(o => o.id);
    setOrders(prev => prev.map(o => orderIds.includes(o.id) ? { ...o, status: 'COMPLETED' } : o));

    const itemIds = matchingOrders.map(o => o.itemId);
    const completedItems = items.filter(i => itemIds.includes(i.id));

    setItems(prev => prev.map(i => itemIds.includes(i.id) ? { ...i, status: 'COMPLETED' } : i));

    completedItems.forEach(item => {
      if (item.type === 'donate' && item.missionId) {
        setMissions(prev => prev.map(m => m.id === item.missionId ? { ...m, collected: m.collected + 1 } : m));
      }
    });

    setUser(prev => ({
      ...prev,
      karmaCoins: prev.karmaCoins + (matchingOrders.length * 50),
      volunteerHours: prev.volunteerHours + (matchingOrders.filter(o => {
        const item = items.find(i => i.id === o.itemId);
        return item?.type === 'donate';
      }).length * 2),
      co2Saved: Number((prev.co2Saved + (matchingOrders.length * 2.5)).toFixed(1))
    }));

    return true;
  };

  const approveItem = (itemId) => {
    setItems(prev => prev.map(i => i.id === itemId ? { ...i, status: 'ACTIVE' } : i));
  };

  // NEW: Reject an item
  const rejectItem = (itemId) => {
    setItems(prev => prev.filter(i => i.id !== itemId));
  };

  const approveMission = (missionId) => {
    setMissions(prev => prev.map(m => m.id === missionId ? { ...m, status: 'ACTIVE' } : m));
  };

  // NEW: Dismiss a mission
  const dismissMission = (missionId) => {
    setMissions(prev => prev.filter(m => m.id !== missionId));
  };

  return (
    <AppContext.Provider value={{
      user, loginAsRole, logout,
      items, setItems, createItem, approveItem, rejectItem,
      missions, setMissions, createMission, approveMission, dismissMission,
      orders, setOrders, checkout,
      requests, createRequest,
      verifyPin
    }}>
      {children}
    </AppContext.Provider>
  );
};

--- FILE: src/hooks/useLocalStorage.js ---
import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            if (saved) return JSON.parse(saved);
        } catch (e) {
            console.error(`Error parsing localStorage key "${key}":`, e);
        }
        return initialValue;
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
        // Force cross-tab sync
        window.dispatchEvent(new Event('storage'));
    }, [key, value]);

    useEffect(() => {
        const handleSync = (e) => {
            if (e.key === key || !e.key) { // !e.key handles custom events
                const saved = localStorage.getItem(key);
                if (saved) {
                    const parsed = JSON.parse(saved);
                    if (JSON.stringify(parsed) !== JSON.stringify(value)) {
                        setValue(parsed);
                    }
                }
            }
        };
        window.addEventListener('storage', handleSync);
        return () => window.removeEventListener('storage', handleSync);
    }, [key, value]);

    return [value, setValue];
};


--- FILE: src/components/AIChatbot.jsx ---
import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const AIChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { items } = useAppContext();
    const [messages, setMessages] = useState([
        { sender: 'ai', text: "👋 Hi! I'm Campus AI. Looking for something specific? (e.g. 'Find me a calculator')" }
    ]);
    const [input, setInput] = useState('');
    const endOfMessagesRef = useRef(null);

    useEffect(() => {
        endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        // 1. Add User Message
        const newMessages = [...messages, { sender: 'user', text: input }];
        setMessages(newMessages);
        const query = input.toLowerCase();
        setInput('');

        // 2. Fake RAG (Retrieval-Augmented Generation) Logic
        setTimeout(() => {
            const results = items.filter(item => 
                item.status === 'ACTIVE' && 
                (item.title.toLowerCase().includes(query) || item.condition.toLowerCase().includes(query))
            );

            let aiReply = "";
            if (results.length > 0) {
                aiReply = `I found ${results.length} item(s) for you! \n\n` + 
                          results.map(r => `• ${r.title} (₹${r.price})`).join('\n');
            } else {
                aiReply = "I couldn't find any matches on campus right now. Should I notify you when someone lists one?";
            }

            setMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);
        }, 600); // Artificial delay to make it feel like an AI is "thinking"
    };

    return (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999 }}>
            {!isOpen && (
                <button onClick={() => setIsOpen(true)} className="hover-lift" style={{ 
                    width: '60px', height: '60px', borderRadius: '30px', background: '#1d1d1f', 
                    color: 'white', border: 'none', fontSize: '24px', cursor: 'pointer', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' 
                }}>✨</button>
            )}

            {isOpen && (
                <div className="animate-scale-in" style={{ 
                    width: '350px', height: '500px', background: 'white', borderRadius: '24px', 
                    boxShadow: '0 15px 40px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', overflow: 'hidden' 
                }}>
                    <div style={{ background: '#1d1d1f', color: 'white', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>✨</span> CampusCycle AI
                        </div>
                        <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
                    </div>

                    <div style={{ flex: 1, padding: '20px', overflowY: 'auto', background: '#fbfbfd', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {messages.map((msg, idx) => (
                            <div key={idx} style={{ 
                                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                background: msg.sender === 'user' ? '#0071e3' : '#e2e8f0',
                                color: msg.sender === 'user' ? 'white' : '#1e293b',
                                padding: '12px 16px', borderRadius: '16px', maxWidth: '80%',
                                fontSize: '0.9rem', lineHeight: '1.4', whiteSpace: 'pre-line'
                            }}>
                                {msg.text}
                            </div>
                        ))}
                        <div ref={endOfMessagesRef} />
                    </div>

                    <form onSubmit={handleSend} style={{ padding: '12px', background: 'white', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '8px' }}>
                        <input 
                            value={input} onChange={e => setInput(e.target.value)}
                            placeholder="Ask the AI to find an item..." 
                            style={{ flex: 1, padding: '12px', borderRadius: '20px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none' }}
                        />
                        <button type="submit" style={{ background: '#0071e3', color: 'white', border: 'none', borderRadius: '20px', padding: '0 16px', fontWeight: '700', cursor: 'pointer' }}>Send</button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AIChatbot;

--- FILE: src/components/AIInspector.jsx ---
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import './AIInspector.css';

const AIInspector = ({ showToast }) => {
    const { interceptedItems, approveIntercept } = useAppContext();
    const [takingPhotos, setTakingPhotos] = useState(false);
    const [currentPhoto, setCurrentPhoto] = useState(0);
    const [scanning, setScanning] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [activeItem, setActiveItem] = useState(null);

    const startScan = (item) => {
        setActiveItem(item);
        setTakingPhotos(true);
        setCurrentPhoto(0);

        // Photo 1: Label
        setTimeout(() => setCurrentPhoto(1), 800);
        // Photo 2: Logo
        setTimeout(() => setCurrentPhoto(2), 1600);
        // Photo 3: Defect
        setTimeout(() => setCurrentPhoto(3), 2400);

        setTimeout(() => {
            setTakingPhotos(false);
            setScanning(true);
            setShowResult(false);

            setTimeout(() => {
                setScanning(false);
                setShowResult(true);
            }, 3000);
        }, 3200);
    };

    const handleApprove = () => {
        approveIntercept(activeItem.id, 'Grade B', 250);
        setActiveItem(null);
        setShowResult(false);
        showToast('Item successfully processed and listed for resale.', 'success');
    };

    const pendingItems = interceptedItems.filter(i => i.status === 'Pending Inspector');

    return (
        <div className="inspector-container">
            <header>
                <h2 className="sub-title">AI Inspection Station</h2>
                <p style={{ color: '#86868b' }}>Automatic grading & pricing for intercepted returns.</p>
            </header>

            {activeItem ? (
                <div className="scanner-view">
                    <img src={activeItem.image} className={`scanner-img ${takingPhotos ? 'photo-flash' : ''}`} alt="Scanning" />

                    <div className="scan-status" style={{ color: takingPhotos ? '#0071e3' : (scanning ? '#10b981' : '#ff3b30') }}>
                        {takingPhotos ? `> SNAPSHOT ${currentPhoto}/3: ${['INITIALIZING', 'BRAND AUTHENTICATION', 'LOGO VERIFICATION', 'ANOMALY DETECTION'][currentPhoto]}` : (scanning ? '> RUNNING NEURAL DIAGNOSTICS...' : '> ANALYSIS COMPLETE')}
                    </div>

                    <div className="scan-overlay">
                        <div className="scan-grid"></div>
                        {takingPhotos && <div className="camera-focus"></div>}
                        {scanning && <div className="scan-line"></div>}
                        {showResult && <div className="defect-box"></div>}
                    </div>

                    {/* Capture Reel */}
                    <div style={{ position: 'absolute', bottom: '20px', left: '20px', display: 'flex', gap: '10px', zIndex: 10 }}>
                        {[1, 2, 3].map(i => (
                            <div key={i} style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '8px',
                                border: `2px solid ${currentPhoto >= i ? '#10b981' : 'rgba(255,255,255,0.3)'}`,
                                background: currentPhoto >= i ? `url(${activeItem.image})` : 'rgba(0,0,0,0.5)',
                                backgroundSize: 'cover',
                                transition: 'all 0.3s ease'
                            }}></div>
                        ))}
                    </div>

                    {showResult && (
                        <div className="analysis-card">
                            <div style={{ marginBottom: '16px' }}>
                                <span className="role-badge" style={{ background: '#fef2f2', color: '#dc2626', marginBottom: '8px', display: 'inline-block' }}>
                                    DEFECT DETECTED
                                </span>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Cosmetic Analysis</h3>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Detected:</span>
                                    <span style={{ fontWeight: '600' }}>Minor Patch (Shoulder)</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Visual Grade:</span>
                                    <span style={{ fontWeight: '600', color: '#0071e3' }}>B (Good)</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Suggested Price:</span>
                                    <span style={{ fontWeight: '600' }}>🪙 250</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '8px', marginTop: '24px' }}>
                                <button className="btn-apple" style={{ flex: 1, padding: '10px' }} onClick={handleApprove}>
                                    Approve & List
                                </button>
                                <button className="btn-apple" style={{ flex: 1, padding: '10px', background: '#f5f5f7', color: '#ff3b30' }} onClick={() => setActiveItem(null)}>
                                    Reject
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                <div className="apple-card" style={{ padding: '60px', textAlign: 'center' }}>
                    {pendingItems.length > 0 ? (
                        <div>
                            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>👕</span>
                            <h3>{pendingItems.length} Items Waiting for Inspection</h3>
                            <p style={{ color: '#86868b', margin: '16px 0 32px' }}>Items intercepted from campus e-commerce returns.</p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
                                {pendingItems.map(item => (
                                    <div key={item.id} className="apple-card" style={{ padding: '16px', boxShadow: 'none', border: '1px solid #f5f5f7' }}>
                                        <img src={item.image} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '12px', marginBottom: '12px' }} alt="" />
                                        <button className="btn-apple" style={{ width: '100%', padding: '8px', fontSize: '0.8rem' }} onClick={() => startScan(item)}>
                                            Start AI Scan
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div>
                            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>✅</span>
                            <h3>Queue Empty</h3>
                            <p style={{ color: '#86868b' }}>No pending returns to inspect right now.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AIInspector;


--- FILE: src/components/AIInspector.css ---
.inspector-container {
    display: flex;
    flex-direction: column;
    gap: 32px;
}

.scanner-view {
    width: 100%;
    height: 500px;
    background: black;
    border-radius: 32px;
    position: relative;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
}

.scanner-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.7;
}

.scan-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

.scan-line {
    position: absolute;
    width: 100%;
    height: 4px;
    background: rgba(16, 185, 129, 0.5);
    box-shadow: 0 0 20px #10b981;
    top: 0;
    animation: scanMove 2s linear infinite;
}

@keyframes scanMove {
    0% {
        top: 0;
    }

    50% {
        top: 100%;
    }

    100% {
        top: 0;
    }
}

.scan-grid {
    position: absolute;
    width: 100%;
    height: 100%;
    background-image:
        linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
        linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px);
    background-size: 30px 30px;
}

.defect-box {
    position: absolute;
    border: 4px solid #ef4444;
    background: rgba(239, 68, 68, 0.2);
    width: 100px;
    height: 100px;
    top: 30%;
    left: 45%;
    animation: pulseBox 1s ease infinite;
}

@keyframes pulseBox {
    0% {
        transform: scale(1);
        border-color: #ef4444;
    }

    50% {
        transform: scale(1.05);
        border-color: #ffffff;
    }

    100% {
        transform: scale(1);
        border-color: #ef4444;
    }
}

.analysis-card {
    position: absolute;
    bottom: 24px;
    right: 24px;
    width: 320px;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(20px);
    border-radius: 20px;
    padding: 24px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    animation: slideInRight 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(50px);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.scan-status {
    position: absolute;
    top: 24px;
    left: 24px;
    color: #10b981;
    font-family: monospace;
    font-weight: 700;
    text-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
}

.photo-flash {
    animation: shutter 0.4s ease-out;
}

@keyframes shutter {
    0% {
        filter: brightness(1);
    }

    50% {
        filter: brightness(3);
    }

    100% {
        filter: brightness(1);
    }
}

.camera-focus {
    position: absolute;
    width: 200px;
    height: 200px;
    border: 2px solid #0071e3;
    border-radius: 20px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    animation: pulsate 0.8s ease-in-out infinite;
}

@keyframes pulsate {
    0% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 0.5;
    }

    50% {
        transform: translate(-50%, -50%) scale(1.05);
        opacity: 0.8;
    }

    100% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 0.5;
    }
}

--- FILE: src/components/BottomNav.jsx ---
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


--- FILE: src/components/CartDrawer.jsx ---
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const CartDrawer = ({ isOpen, onClose, cart, setCart }) => {
    const { user, checkout } = useAppContext();
    const [paymentMode, setPaymentMode] = useState('UPI');
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    if (!isOpen) return null;

    const totalCash = cart.filter(i => i.price > 0).reduce((acc, i) => acc + i.price, 0);

    const handlePlaceOrder = () => {
        setIsCheckingOut(true);

        // v6.0: Batch checkout generates ONE PIN for the whole bag
        checkout(cart, paymentMode);

        setTimeout(() => {
            setCart([]);
            setIsCheckingOut(false);
            onClose();
            alert('Secure Checkout Complete! One 4-digit PIN generated for your entire bag. View it in My Orders.');
        }, 1500);
    };

    const removeItem = (id) => {
        setCart(prev => prev.filter(i => i.id !== id));
    };

    return (
        <div className="cart-overlay" onClick={onClose} style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(8px)',
            zIndex: 3000,
            display: 'flex',
            justifyContent: 'flex-end'
        }}>
            <div className="cart-panel animate-slide-in-right" onClick={e => e.stopPropagation()} style={{
                width: '400px',
                height: '100%',
                background: 'white',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '-20px 0 50px rgba(0,0,0,0.1)'
            }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: '800', margin: 0 }}>My Bag.</h2>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#86868b' }}>✕</button>
                </header>

                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {cart.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '100px 0', color: '#86868b' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🛍️</div>
                            <p>Your bag is empty.</p>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} style={{ display: 'flex', gap: '20px', marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid #f5f5f7' }}>
                                <img src={item.image} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '12px' }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <h4 style={{ margin: '0 0 4px 0', fontSize: '1.1rem' }}>{item.title}</h4>
                                        <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: '#ff3b30', cursor: 'pointer', fontSize: '0.8rem' }}>Remove</button>
                                    </div>
                                    <p style={{ margin: 0, color: '#0071e3', fontWeight: '700' }}>
                                        ₹ {item.price.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div style={{ padding: '32px 0 0 0', borderTop: '2px solid #f5f5f7' }}>
                        <div style={{ marginBottom: '32px' }}>
                            <label style={{ fontSize: '0.8rem', fontWeight: '800', color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '16px' }}>
                                Handover Payment Mode
                            </label>
                            <div style={{ display: 'flex', gap: '12px', background: '#f5f5f7', padding: '6px', borderRadius: '12px' }}>
                                <button
                                    onClick={() => setPaymentMode('UPI')}
                                    style={{
                                        flex: 1, padding: '10px', borderRadius: '8px', border: 'none',
                                        background: paymentMode === 'UPI' ? 'white' : 'transparent',
                                        boxShadow: paymentMode === 'UPI' ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                                        fontWeight: '700', cursor: 'pointer'
                                    }}
                                >UPI</button>
                                <button
                                    onClick={() => setPaymentMode('COD')}
                                    style={{
                                        flex: 1, padding: '10px', borderRadius: '8px', border: 'none',
                                        background: paymentMode === 'COD' ? 'white' : 'transparent',
                                        boxShadow: paymentMode === 'COD' ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                                        fontWeight: '700', cursor: 'pointer'
                                    }}
                                >Cash</button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
                            <span style={{ fontSize: '1.2rem', fontWeight: '600' }}>Total</span>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>₹{totalCash.toLocaleString()}</div>
                            </div>
                        </div>

                        <button
                            className="btn-apple"
                            disabled={isCheckingOut}
                            style={{ width: '100%', padding: '20px', fontSize: '1.1rem', background: '#0071e3', color: 'white' }}
                            onClick={handlePlaceOrder}
                        >
                            {isCheckingOut ? 'Securing PIN...' : 'Secure Checkout'}
                        </button>
                    </div>
                )}
            </div>

            <style>{`
                .cart-overlay { animation: fadeIn 0.3s ease; }
                .animate-slide-in-right { animation: slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
                @keyframes slideInRight {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
            `}</style>
        </div>
    );
};

export default CartDrawer;


--- FILE: src/components/ImpactMap.jsx ---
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


--- FILE: src/components/ImpactMap.css ---
.map-container {
    width: 100%;
    height: 400px;
    background-color: #f5f5f7;
    border-radius: 24px;
    position: relative;
    overflow: hidden;
    border: 1px solid var(--glass-border);
    box-shadow: var(--shadow);
    margin-bottom: 40px;
}

.map-svg {
    width: 100%;
    height: 100%;
    display: block;
}

.map-pin {
    cursor: pointer;
    transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.map-pin:hover {
    transform: scale(1.3) translateY(-5px);
}

.pin-shadow {
    fill: rgba(0, 0, 0, 0.1);
}

.map-overlay {
    position: absolute;
    top: 20px;
    left: 20px;
    background: white;
    padding: 12px 16px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    pointer-events: none;
    z-index: 10;
}

.map-popup {
    position: absolute;
    background: white;
    padding: 16px;
    border-radius: 16px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    width: 240px;
    z-index: 20;
    pointer-events: all;
    animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes popIn {
    from {
        opacity: 0;
        transform: scale(0.8) translateY(10px);
    }

    to {
        opacity: 1;
        transform: scale(1) translateY(0);
    }
}

.map-legend {
    position: absolute;
    bottom: 20px;
    right: 20px;
    background: var(--glass);
    backdrop-filter: blur(10px);
    padding: 8px 12px;
    border-radius: 980px;
    display: flex;
    gap: 12px;
    font-size: 0.75rem;
    font-weight: 600;
    border: 1px solid var(--glass-border);
}

.legend-item {
    display: flex;
    align-items: center;
    gap: 6px;
}

.dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
}

--- FILE: src/components/InterventionHub.jsx ---
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const InterventionHub = () => {
    const { verifyPin, orders, items } = useAppContext();
    const [pin, setPin] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);
    const [result, setResult] = useState(null); // { success, message }

    const handleVerify = (e) => {
        e.preventDefault();
        if (pin.length !== 4) return;

        setIsVerifying(true);
        setResult(null);

        setTimeout(() => {
            const success = verifyPin(pin);
            setIsVerifying(false);
            if (success) {
                setResult({ success: true, message: 'PIN Verified. Exchange Authorized.' });
                setPin('');
            } else {
                setResult({ success: false, message: 'Invalid or Expired PIN.' });
            }
        }, 1200);
    };

    return (
        <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <header style={{ marginBottom: '40px', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>Logistics Hub.</h1>
                <p style={{ color: '#86868b', fontSize: '1.2rem' }}>Enter the student's 4-digit PIN to release the transaction.</p>
            </header>

            <div className="apple-card" style={{ padding: '48px', textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '24px' }}>🛡️</div>
                <form onSubmit={handleVerify}>
                    <div style={{ position: 'relative', marginBottom: '32px' }}>
                        <input
                            type="text"
                            maxLength="4"
                            placeholder="0 0 0 0"
                            value={pin}
                            onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                            style={{
                                width: '100%',
                                fontSize: '4rem',
                                padding: '24px',
                                textAlign: 'center',
                                letterSpacing: '16px',
                                fontWeight: '800',
                                border: '2px solid #eee',
                                borderRadius: '24px',
                                background: '#fbfbfd',
                                fontFamily: 'monospace',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-apple"
                        disabled={pin.length !== 4 || isVerifying}
                        style={{ width: '100%', padding: '20px', fontSize: '1.2rem', background: '#0071e3', color: 'white' }}
                    >
                        {isVerifying ? 'Verifying Securely...' : 'Unlock Transaction'}
                    </button>
                </form>

                {result && (
                    <div className="animate-scale-in" style={{
                        marginTop: '32px', padding: '20px', borderRadius: '16px',
                        background: result.success ? '#f0fdf4' : '#fef2f2',
                        color: result.success ? '#15803d' : '#991b1b',
                        fontWeight: '700'
                    }}>
                        {result.success ? '✅ ' : '❌ '} {result.message}
                    </div>
                )}
            </div>

            <div style={{ marginTop: '48px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '20px' }}>The PIN Rule</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="apple-card" style={{ padding: '20px', background: '#f5f5f7' }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>👤</div>
                        <p style={{ fontSize: '0.85rem', margin: 0 }}><strong>Buyer/Donor</strong> holds the PIN in their "My Orders".</p>
                    </div>
                    <div className="apple-card" style={{ padding: '20px', background: '#f5f5f7' }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🏢</div>
                        <p style={{ fontSize: '0.85rem', margin: 0 }}><strong>Logistics Node (NGO)</strong> enters the PIN to finalize.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InterventionHub;


--- FILE: src/components/ReturnIntercept.jsx ---
import React from 'react';
import { useAppContext } from '../context/AppContext';

const ReturnIntercept = ({ order, onCancel, onConfirm, showToast }) => {
    const { user } = useAppContext();

    const handleCampusDrop = () => {
        onConfirm(order);
        onCancel();
    };

    const handleStandardReturn = () => {
        showToast("Standard return initiated. Please wait for courier pickup.", "success");
        onCancel();
    };

    return (
        <div className="modal-overlay">
            <div className="apple-card modal-content animate-fade-in">
                <h2 className="sub-title" style={{ color: 'var(--primary)' }}>Wait! Don't ship it back.</h2>
                <p style={{ marginBottom: '20px' }}>
                    Drop it at <strong>Hostel Gate Node</strong> for an <strong>Instant Refund</strong> + 50 Karma Coins.
                </p>

                <div className="info-box" style={{
                    background: '#f0fdf4',
                    padding: '16px',
                    borderRadius: '12px',
                    marginBottom: '20px',
                    border: '1px solid #dcfce7'
                }}>
                    <span style={{ fontSize: '0.8rem', color: '#15803d', fontWeight: '600' }}>
                        🌱 Sustainable Choice: Saves 1.2kg carbon emission.
                    </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <button className="btn-apple" onClick={handleCampusDrop}>
                        Drop at Node (Instant Refund)
                    </button>
                    <button className="btn-apple"
                        style={{ background: '#f5f5f7', color: 'var(--text)' }}
                        onClick={handleStandardReturn}>
                        No, Standard Courier Return
                    </button>
                    <button className="pill-btn" onClick={onCancel}>Cancel</button>
                </div>
            </div>

            <style jsx>{`
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2000;
                    padding: 20px;
                }
                .modal-content {
                    width: 100%;
                    max-width: 400px;
                }
            `}</style>
        </div>
    );
};

export default ReturnIntercept;


--- FILE: src/components/Sidebar.jsx ---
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


--- FILE: src/components/SmartSellWizard.jsx ---
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const SmartSellWizard = ({ onClose, initialPath = null }) => {
    const [step, setStep] = useState(initialPath ? 2 : 1);
    const [path, setPath] = useState(initialPath);
    const { createItem, missions } = useAppContext();

    const [formData, setFormData] = useState({
        title: '', price: '', condition: 'Good',
        returnDeadline: '', missionId: '', proofOfBill: false, image: null
    });
    const [error, setError] = useState('');

    // ✨ AI PRICE PREDICTOR STATE
    const [aiSuggestedPrice, setAiSuggestedPrice] = useState(null);

    // ✨ THE "FAKE" AI MODEL
    useEffect(() => {
        const text = formData.title.toLowerCase();
        if (text.includes('calculator')) setAiSuggestedPrice(800);
        else if (text.includes('kettle')) setAiSuggestedPrice(350);
        else if (text.includes('headphone') || text.includes('earbud')) setAiSuggestedPrice(1200);
        else if (text.includes('book') || text.includes('textbook')) setAiSuggestedPrice(400);
        else if (text.includes('drafter') || text.includes('drawing')) setAiSuggestedPrice(450);
        else if (text.includes('keyboard') || text.includes('mouse')) setAiSuggestedPrice(800);
        else setAiSuggestedPrice(null);
    }, [formData.title]);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!formData.image) {
            setError('Please upload an image of the item.');
            return;
        }

        if (path === 'flash') {
            if (Number(formData.price) >= 5000) {
                setError('Flash Return price must be strictly under ₹5,000.');
                return;
            }
            if (!formData.proofOfBill) {
                setError('Proof of bill/receipt is required for Flash Returns.');
                return;
            }
        }

        createItem({
            title: formData.title,
            price: path === 'donate' ? 0 : Number(formData.price),
            type: path,
            condition: formData.condition,
            proofOfBill: formData.proofOfBill,
            returnDeadline: formData.returnDeadline,
            missionId: formData.missionId,
            image: formData.image
        });
        setStep(3);
    };

    return (
        <div style={{
            position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex',
            alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
            <div style={{
                background: 'white', width: '100%', maxWidth: step === 1 ? '700px' : '500px',
                borderRadius: '28px', position: 'relative', overflow: 'hidden',
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', padding: '48px',
                maxHeight: '90vh', overflowY: 'auto'
            }}>
                <button onClick={onClose} style={{
                    position: 'absolute', top: '24px', right: '24px', width: '36px', height: '36px',
                    borderRadius: '50%', background: '#f5f5f7', border: 'none', fontSize: '1.2rem',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#86868b', transition: 'all 0.2s'
                }}>✕</button>

                {step === 1 && (
                    <div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>Circulate.</h2>
                        <p style={{ color: '#86868b', fontSize: '1.1rem', marginBottom: '40px' }}>Choose how you'd like to list your item today.</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div className="hover-lift" onClick={() => { setPath('flash'); setStep(2); }} style={{ padding: '24px', background: '#fef2f2', borderRadius: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '20px', border: '1px solid #fee2e2' }}>
                                <div style={{ fontSize: '2.5rem' }}>⚡</div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800', color: '#991b1b' }}>Flash Return</h3>
                                    <p style={{ margin: '4px 0 0', color: '#b91c1c', fontSize: '0.9rem' }}>Leaving campus soon? Recover cash instantly. Items strictly under ₹5k.</p>
                                </div>
                            </div>

                            <div className="hover-lift" onClick={() => { setPath('thrift'); setStep(2); }} style={{ padding: '24px', background: '#f0f9ff', borderRadius: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '20px', border: '1px solid #e0f2fe' }}>
                                <div style={{ fontSize: '2.5rem' }}>🛍️</div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800', color: '#0369a1' }}>Bazaar Thrift</h3>
                                    <p style={{ margin: '4px 0 0', color: '#0ea5e9', fontSize: '0.9rem' }}>Traditional peer-to-peer listing for the student marketplace.</p>
                                </div>
                            </div>

                            <div className="hover-lift" onClick={() => { setPath('donate'); setStep(2); }} style={{ padding: '24px', background: '#f0fdf4', borderRadius: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '20px', border: '1px solid #dcfce7' }}>
                                <div style={{ fontSize: '2.5rem' }}>🤝</div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800', color: '#166534' }}>Karma Donation</h3>
                                    <p style={{ margin: '4px 0 0', color: '#15803d', fontSize: '0.9rem' }}>Give to active NGO missions and earn verified Karma Coins.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <form onSubmit={handleSubmit}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>
                            {path === 'flash' ? 'Flash Setup' : path === 'donate' ? 'Donate Item' : 'Listing Info'}
                        </h2>
                        <p style={{ color: '#86868b', fontSize: '1rem', marginBottom: '32px' }}>Provide a few details to get started.</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>Item Photo</label>
                                <div style={{
                                    position: 'relative', width: '100%', height: formData.image ? '200px' : '100px',
                                    border: '2px dashed #cbd5e1', borderRadius: '12px', background: '#f8fafc',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
                                }}>
                                    {formData.image ? (
                                        <img src={formData.image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <span style={{ color: '#64748b', fontWeight: '600' }}>+ Click to Upload Photo</span>
                                    )}
                                    <input
                                        type="file" accept="image/*" onChange={handleImageUpload}
                                        style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }}
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>Item Title</label>
                                <input style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none' }}
                                    placeholder="e.g. Scientific Calculator" required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                            </div>

                            {path !== 'donate' && (
                                <div style={{ display: 'flex', gap: '16px' }}>
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>Price (₹)</label>
                                        <input style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none' }}
                                            type="number" placeholder="0" required value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />

                                        {/* ✨ BULLETPROOF AI BADGE ✨ */}
                                        {aiSuggestedPrice !== null && (
                                            <div style={{
                                                marginTop: '12px', padding: '10px 12px', background: '#ecfdf5',
                                                borderRadius: '10px', border: '1px solid #10b981', display: 'flex',
                                                alignItems: 'center', justifyContent: 'space-between'
                                            }}>
                                                <span style={{ fontSize: '0.85rem', color: '#047857', fontWeight: '800' }}>
                                                    ✨ AI: ₹{aiSuggestedPrice}
                                                </span>
                                                <button type="button" onClick={() => setFormData({ ...formData, price: aiSuggestedPrice })}
                                                    style={{ background: '#10b981', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '800' }}>
                                                    Apply
                                                </button>
                                            </div>
                                        )}
                                        {/* --------------------------- */}

                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>Condition</label>
                                        <select style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none' }}
                                            value={formData.condition} onChange={e => setFormData({ ...formData, condition: e.target.value })}>
                                            <option value="New">Unopened</option>
                                            <option value="Like New">Like New</option>
                                            <option value="Good">Good</option>
                                            <option value="Fair">Fair</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            {path === 'flash' && (
                                <>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>Return Deadline</label>
                                        <input style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none' }}
                                            type="date" required value={formData.returnDeadline} onChange={e => setFormData({ ...formData, returnDeadline: e.target.value })} />
                                    </div>

                                    <div onClick={() => setFormData({ ...formData, proofOfBill: !formData.proofOfBill })}
                                        style={{ padding: '20px', borderRadius: '16px', border: formData.proofOfBill ? '2px solid #10b981' : '2px dashed #cbd5e1', background: formData.proofOfBill ? '#f0fdf4' : '#f8fafc', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '16px', transition: 'all 0.2s' }}>
                                        <div style={{ width: '24px', height: '24px', borderRadius: '6px', background: formData.proofOfBill ? '#10b981' : 'white', border: '2px solid', borderColor: formData.proofOfBill ? '#10b981' : '#cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                                            {formData.proofOfBill && "✓"}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '700', color: formData.proofOfBill ? '#15803d' : '#1e293b' }}>Proof of Receipt</div>
                                            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>I have the original bill/box.</div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {path === 'donate' && (
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>Select NGO Mission</label>
                                    <select style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none' }}
                                        required value={formData.missionId} onChange={e => setFormData({ ...formData, missionId: e.target.value })}>
                                        <option value="">Select a mission...</option>
                                        {missions.filter(m => m.status === 'ACTIVE').map(m => (
                                            <option key={m.id} value={m.id}>{m.ngoName}: {m.title}</option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        </div>

                        {error && <p style={{ color: '#ff3b30', fontSize: '0.9rem', marginTop: '24px', fontWeight: '700', textAlign: 'center' }}>{error}</p>}

                        <button type="submit" style={{
                            width: '100%', padding: '18px', borderRadius: '14px', background: path === 'donate' ? '#10b981' : '#0071e3',
                            color: 'white', fontSize: '1.1rem', fontWeight: '700', border: 'none',
                            cursor: 'pointer', marginTop: '32px', boxShadow: '0 4px 12px rgba(0, 113, 227, 0.2)'
                        }}>
                            {path === 'flash' ? 'Verify & List' : 'Post to Marketplace'}
                        </button>
                    </form>
                )}

                {step === 3 && (
                    <div style={{ textAlign: 'center', padding: '48px 0' }}>
                        <div style={{ fontSize: '4rem', marginBottom: '24px' }}>✨</div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '16px' }}>Go Live.</h2>
                        <p style={{ color: '#86868b', fontSize: '1.1rem', marginBottom: '32px', maxWidth: '400px', margin: '0 auto 32px' }}>
                            {path === 'flash'
                                ? 'Admin will vet your listing. Verification usually takes ~2 hours.'
                                : 'Your item is now live in the student marketplace.'}
                        </p>
                        <button className="btn-apple" style={{ width: '100%', padding: '18px', fontSize: '1.1rem', background: '#1d1d1f' }} onClick={onClose}>Done</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SmartSellWizard;

--- FILE: src/components/SwipeDeck.jsx ---
import React, { useState } from 'react';
import './SwipeDeck.css';

const SwipeDeck = ({ items, onLike, onClose }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [swipedIndex, setSwipedIndex] = useState(null);
    const [swipeDirection, setSwipeDirection] = useState(null);

    const currentItem = items[currentIndex];

    const handleSwipe = (direction) => {
        setSwipedIndex(currentIndex);
        setSwipeDirection(direction);

        if (direction === 'right') {
            onLike(currentItem);
        }

        // Move to next card after animation
        setTimeout(() => {
            setSwipedIndex(null);
            setSwipeDirection(null);
            setCurrentIndex(prev => prev + 1);
        }, 500);
    };

    if (currentIndex >= items.length) {
        return (
            <div className="swipe-overlay">
                <div className="swipe-modal-content">
                    <div className="swipe-header">
                        <h2>Thrift Swipe</h2>
                        <button className="btn-apple" onClick={onClose}>Close</button>
                    </div>
                    <div className="apple-card" style={{ padding: '40px', textAlign: 'center', boxShadow: 'none' }}>
                        <h3>No more clothes!</h3>
                        <p style={{ color: '#86868b', margin: '20px 0' }}>You've seen all the trending fits for today.</p>
                        <button className="btn-apple" onClick={onClose}>Return to Bazaar</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="swipe-overlay animate-fade-in">
            <div className="swipe-modal-content">
                <div className="swipe-header">
                    <div>
                        <h2>Trending Clothes</h2>
                        <p style={{ fontSize: '0.8rem', color: '#86868b' }}>Swipe right to wishlist</p>
                    </div>
                    <button className="btn-apple" style={{ background: '#f5f5f7', color: 'var(--text)' }} onClick={onClose}>✕</button>
                </div>

                <div className="deck-container">
                    {/* Next Card Preview */}
                    {currentIndex + 1 < items.length && (
                        <div className="swipe-card" style={{ transform: 'scale(0.95) translateY(10px)', zIndex: 1 }}>
                            <img src={items[currentIndex + 1].image} alt="Next" />
                        </div>
                    )}

                    {/* Current Card */}
                    <div className={`swipe-card ${swipedIndex === currentIndex ? (swipeDirection === 'right' ? 'swiped-right' : 'swiped-left') : ''}`} style={{ zIndex: 10 }}>
                        <img src={currentItem.image} alt={currentItem.name} />
                        <div className="swipe-card-info">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                <h3>{currentItem.name}</h3>
                                <span className="role-badge" style={{ background: '#f5f5f7' }}>{currentItem.condition}</span>
                            </div>
                            <p className="price">🪙 {currentItem.priceCoins}</p>
                        </div>
                    </div>
                </div>

                <div className="swipe-controls">
                    <button className="swipe-btn dislike" onClick={() => handleSwipe('left')}>✕</button>
                    <button className="swipe-btn like" onClick={() => handleSwipe('right')}>❤️</button>
                </div>
            </div>
        </div>
    );
};

export default SwipeDeck;


--- FILE: src/components/SwipeDeck.css ---
.swipe-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(8px);
    z-index: 2000;
    display: flex;
    justify-content: center;
    align-items: center;
}

.swipe-modal-content {
    width: 480px;
    max-width: 95vw;
    height: 90vh;
    background: #fbfbfd;
    border-radius: 30px;
    display: flex;
    flex-direction: column;
    padding: 24px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    position: relative;
}

.swipe-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.deck-container {
    flex: 1;
    position: relative;
    width: 100%;
    perspective: 1000px;
}

.swipe-card {
    position: absolute;
    width: 100%;
    height: 100%;
    background: white;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    transition: transform 0.3s ease, opacity 0.3s ease;
    user-select: none;
    cursor: grab;
}

.swipe-card:active {
    cursor: grabbing;
}

.swipe-card img {
    width: 100%;
    height: 70%;
    object-fit: cover;
}

.swipe-card-info {
    padding: 20px;
}

.swipe-card-info h3 {
    font-size: 1.5rem;
    margin-bottom: 8px;
}

.swipe-card-info .price {
    font-size: 1.25rem;
    color: var(--primary);
    font-weight: 700;
}

.swipe-controls {
    display: flex;
    justify-content: center;
    gap: 30px;
    padding: 20px 0;
}

.swipe-btn {
    width: 70px;
    height: 70px;
    border-radius: 50%;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    cursor: pointer;
    transition: transform 0.2s ease;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.swipe-btn:hover {
    transform: scale(1.1);
}

.swipe-btn.dislike {
    background: #fff;
    color: #ff3b30;
}

.swipe-btn.like {
    background: #fff;
    color: #34c759;
}

@keyframes swipe-left {
    to {
        transform: translateX(-200%) rotate(-30deg);
        opacity: 0;
    }
}

@keyframes swipe-right {
    to {
        transform: translateX(200%) rotate(30deg);
        opacity: 0;
    }
}

.swiped-left {
    animation: swipe-left 0.5s forwards;
}

.swiped-right {
    animation: swipe-right 0.5s forwards;
}

--- FILE: src/components/TopNav.jsx ---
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


--- FILE: src/views/AdminDashboard.jsx ---
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import InterventionHub from '../components/InterventionHub';

const AdminDashboard = ({ view: activeTab }) => {
    // IMPORTED THE NEW FUNCTIONS HERE
    const { items, missions, approveItem, rejectItem, approveMission, dismissMission, user, orders } = useAppContext();
    
    const [scanningId, setScanningId] = useState(null);
    const [scannedIds, setScannedIds] = useState({});

    const pendingItems = items.filter(i => i.status === 'PENDING_ADMIN');
    const pendingMissions = missions.filter(m => m.status === 'PENDING_ADMIN');

    const completedOrders = orders.filter(o => o.status === 'COMPLETED');
    const totalCO2 = items.filter(i => i.status === 'COMPLETED').length * 2.5;
    const totalCash = completedOrders.reduce((acc, o) => {
        const item = items.find(i => i.id === o.itemId);
        return acc + (item?.price || 0);
    }, 0);
    const totalWasteDiverted = completedOrders.length * 0.8;

    const handleAIVerify = (id) => {
        setScanningId(id);
        setTimeout(() => {
            setScanningId(null);
            setScannedIds(prev => ({ ...prev, [id]: true }));
        }, 2000); 
    };

    const DashboardHome = () => (
        <div className="animate-fade-in">
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>Platform Health.</h1>
            <p style={{ color: '#86868b', fontSize: '1.2rem', marginBottom: '40px' }}>Global oversight of the CampusCycle ecosystem.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '48px' }}>
                <div className="apple-card" style={{ padding: '32px', background: 'black', color: 'white' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#10b981', marginBottom: '8px' }}>TOTAL CO2 SAVED</div>
                    <div style={{ fontSize: '3rem', fontWeight: '800' }}>{totalCO2.toLocaleString()}kg</div>
                </div>
                <div className="apple-card" style={{ padding: '32px', background: '#f5f5f7' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#0071e3', marginBottom: '8px' }}>CASH CIRCULATED</div>
                    <div style={{ fontSize: '3rem', fontWeight: '800' }}>₹{totalCash.toLocaleString()}</div>
                </div>
                <div className="apple-card" style={{ padding: '32px', background: '#f5f5f7' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#6366f1', marginBottom: '8px' }}>WASTE DIVERTED</div>
                    <div style={{ fontSize: '3rem', fontWeight: '800' }}>{totalWasteDiverted.toFixed(1)}kg</div>
                </div>
            </div>
        </div>
    );

    const InspectorView = () => (
        <div className="animate-fade-in">
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>Approval Queue.</h1>
            <p style={{ color: '#86868b', fontSize: '1.2rem', marginBottom: '40px' }}>Vet listings and missions for compliance using AI Vision.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                <div>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: '800', textTransform: 'uppercase', color: '#86868b', marginBottom: '24px' }}>
                        Pending Listings ({pendingItems.length})
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {pendingItems.length === 0 ? (
                            <p style={{ padding: '24px', textAlign: 'center', color: '#86868b' }}>No items pending review.</p>
                        ) : (
                            pendingItems.map(item => (
                                <div key={item.id} className="apple-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <div style={{ display: 'flex', gap: '16px' }}>
                                        <div style={{ position: 'relative', width: '100px', height: '100px' }}>
                                            <img src={item.image} style={{ width: '100%', height: '100%', borderRadius: '12px', objectFit: 'cover' }} />
                                            {scanningId === item.id && (
                                                <div style={{ position: 'absolute', inset: 0, background: 'rgba(16, 185, 129, 0.3)', border: '2px solid #10b981', borderRadius: '12px', animation: 'pulse 1s infinite' }}></div>
                                            )}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{item.title}</h4>
                                                <span className="role-badge" style={{ background: '#f1f5f9' }}>{item.type.toUpperCase()}</span>
                                            </div>
                                            <p style={{ margin: '4px 0 0 0', fontSize: '1rem', color: '#0071e3', fontWeight: '700' }}>₹{item.price}</p>
                                            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#86868b' }}>Condition Claim: {item.condition}</p>
                                        </div>
                                    </div>

                                    <div style={{ marginTop: '8px', borderTop: '1px solid #f1f5f9', paddingTop: '16px' }}>
                                        {scanningId === item.id ? (
                                            <div style={{ textAlign: 'center', color: '#10b981', fontWeight: '700', fontSize: '0.9rem' }}>
                                                🧠 AI analyzing image for condition & authenticity...
                                            </div>
                                        ) : scannedIds[item.id] ? (
                                            <div>
                                                <div style={{ background: '#f0fdf4', color: '#15803d', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '16px' }}>
                                                    <strong>✓ AI Verdict: Authentic.</strong> Condition matches "Good". Safe to list.
                                                </div>
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <button className="btn-apple" style={{ flex: 1, padding: '10px', fontSize: '0.9rem', background: '#0071e3' }} onClick={() => approveItem(item.id)}>Approve & Publish</button>
                                                    {/* ADDED REJECT ONCLICK */}
                                                    <button className="btn-apple" style={{ padding: '10px', fontSize: '0.9rem', background: '#fef2f2', color: '#dc2626' }} onClick={() => rejectItem(item.id)}>Reject</button>
                                                </div>
                                            </div>
                                        ) : (
                                            <button className="btn-apple" style={{ width: '100%', padding: '12px', fontSize: '0.95rem', background: '#1d1d1f' }} onClick={() => handleAIVerify(item.id)}>
                                                ✨ Verify with AI Vision
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: '800', textTransform: 'uppercase', color: '#86868b', marginBottom: '24px' }}>
                        NGO Missions ({pendingMissions.length})
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {pendingMissions.length === 0 ? (
                            <p style={{ padding: '24px', textAlign: 'center', color: '#86868b' }}>No missions pending review.</p>
                        ) : (
                            pendingMissions.map(mission => (
                                <div key={mission.id} className="apple-card" style={{ padding: '24px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                        <h4 style={{ margin: 0 }}>{mission.title}</h4>
                                        <span style={{ fontSize: '0.8rem', color: '#86868b' }}>{mission.ngoName}</span>
                                    </div>
                                    <p style={{ fontSize: '0.9rem', color: '#86868b', marginBottom: '20px' }}>Target: {mission.target} items</p>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button className="btn-apple" style={{ flex: 1, padding: '8px', fontSize: '0.8rem', background: '#10b981', color: 'white' }} onClick={() => approveMission(mission.id)}>Vet Mission</button>
                                        {/* ADDED DISMISS ONCLICK */}
                                        <button className="btn-apple" style={{ flex: 1, padding: '8px', fontSize: '0.8rem', background: '#f5f5f7', color: '#ff3b30' }} onClick={() => dismissMission(mission.id)}>Dismiss</button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
            
            <style>{`
                @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; transform: scale(1.02); } 100% { opacity: 1; } }
            `}</style>
        </div>
    );

    return (
        <div style={{ padding: '24px 40px' }}>
            {activeTab === 'dashboard' && <DashboardHome />}
            {activeTab === 'inspector' && <InspectorView />}
            {activeTab === 'scanner' && <InterventionHub />}
        </div>
    );
};

export default AdminDashboard;

--- FILE: src/views/ISOBoard.jsx ---
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const ISOBoard = () => {
    const { requests, createRequest } = useAppContext();
    const [newRequest, setNewRequest] = useState('');

    const handlePost = () => {
        if (!newRequest.trim()) return;
        createRequest(newRequest);
        setNewRequest('');
    };

    const formatTimestamp = (ts) => {
        const diff = Date.now() - ts;
        if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
        return `${Math.floor(diff / 86400000)}d ago`;
    };

    return (
        <div className="animate-fade-in" style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
            <header style={{ marginBottom: '64px', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3.5rem', fontWeight: '800', letterSpacing: '-0.05em', marginBottom: '12px' }}>ISO Board.</h1>
                <p style={{ color: '#86868b', fontSize: '1.4rem' }}>"In Search Of" — Post your needs, let the campus provide.</p>
            </header>

            <div className="apple-card" style={{ marginBottom: '64px', padding: '48px', background: '#fbfbfd', border: 'none', boxShadow: 'var(--shadow-premium)' }}>
                <h3 style={{ margin: '0 0 24px 0', fontSize: '1.4rem', fontWeight: '800' }}>Post a New Request</h3>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <input
                        className="inp"
                        placeholder="What item are you looking for? (e.g. Lab Coat, Kettle)"
                        style={{ flex: 1, padding: '20px' }}
                        value={newRequest}
                        onChange={(e) => setNewRequest(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handlePost()}
                    />
                    <button className="btn-apple" style={{ minWidth: '180px', padding: '0 32px' }} onClick={handlePost}>Post Request</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                {requests.slice().reverse().map(wish => (
                    <div key={wish.id} className="market-card" style={{
                        padding: '32px',
                        opacity: wish.status === 'FULFILLED' ? 0.6 : 1,
                        background: 'white',
                        border: 'none',
                        boxShadow: 'var(--shadow-premium)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <div className="glass-badge" style={{ background: '#f5f5f7', border: 'none' }}>
                                {wish.status}
                            </div>
                            <span style={{ fontSize: '0.85rem', color: '#86868b', fontWeight: '600' }}>{formatTimestamp(wish.timestamp)}</span>
                        </div>

                        <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {wish.userName} IS LOOKING FOR:
                        </h4>
                        <h3 style={{ margin: '0 0 24px 0', fontSize: '1.6rem', fontWeight: '800', color: '#0071e3' }}>
                            {wish.title}
                        </h3>

                        {wish.status === 'OPEN' && (
                            <button className="btn-apple" style={{
                                width: '100%',
                                background: '#f5f5f7',
                                color: '#0071e3',
                                fontWeight: '800'
                            }}>
                                I Can Provide This
                            </button>
                        )}
                        {wish.status === 'FULFILLED' && (
                            <div style={{ textAlign: 'center', color: '#10b981', fontWeight: '800' }}>✓ FULFILLED</div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ISOBoard;


--- FILE: src/views/MyOrders.jsx ---
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const MyOrders = () => {
    const { orders, items, user } = useAppContext();
    const [now, setNow] = useState(Date.now());

    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 10000); // Update every 10s
        return () => clearInterval(timer);
    }, []);

    // Group orders by Batch PIN for unified display
    const myOrders = orders.filter(o => o.buyerId === user?.id);

    // Create a Map of pins to orders
    const batches = myOrders.reduce((acc, order) => {
        if (!acc[order.pin]) acc[order.pin] = [];
        acc[order.pin].push(order);
        return acc;
    }, {});

    return (
        <div className="animate-fade-in" style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '32px' }}>My Stash.</h1>

            {Object.keys(batches).length === 0 ? (
                <div className="apple-card" style={{ padding: '60px', textAlign: 'center', opacity: 0.6 }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📦</div>
                    <h3>Your stash is empty.</h3>
                    <p>Items you buy or donate will appear here for handover.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                    {Object.entries(batches).reverse().map(([pin, batchOrders]) => {
                        const firstOrder = batchOrders[0];
                        const isExpired = now > firstOrder.reservationExpiry;
                        const isCompleted = batchOrders.every(o => o.status === 'COMPLETED');
                        const isPending = !isCompleted && !isExpired;

                        return (
                            <div key={pin} className="apple-card" style={{
                                padding: '32px',
                                border: isPending ? '2px solid #0071e3' : '1px solid #eee',
                                background: isExpired ? '#fffcfc' : 'white'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                                    <div>
                                        <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#86868b', textTransform: 'uppercase' }}>
                                            Batch Handover
                                        </span>
                                        <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{batchOrders.length} Items in Bag</h3>
                                    </div>
                                    <span style={{
                                        fontSize: '0.8rem', fontWeight: '800', padding: '6px 12px', borderRadius: '8px',
                                        background: isCompleted ? '#f0fdf4' : isExpired ? '#fee2e2' : '#eef2ff',
                                        color: isCompleted ? '#15803d' : isExpired ? '#991b1b' : '#4338ca'
                                    }}>
                                        {isCompleted ? '✓ COMPLETED' : isExpired ? '⚡ EXPIRED' : '🕒 PENDING HANDOVER'}
                                    </span>
                                </div>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
                                    {batchOrders.map(order => {
                                        const item = items.find(i => i.id === order.itemId);
                                        return (
                                            <div key={order.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#f5f5f7', padding: '8px 16px', borderRadius: '12px' }}>
                                                <img src={item?.image} style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }} />
                                                <div>
                                                    <div style={{ fontSize: '0.85rem', fontWeight: '700' }}>{item?.title}</div>
                                                    <div style={{ fontSize: '0.75rem', color: '#86868b' }}>₹{item?.price}</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {isPending && (
                                    <div style={{
                                        padding: '32px', background: '#1d1d1f', color: 'white', borderRadius: '20px',
                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                    }}>
                                        <div>
                                            <div style={{ fontSize: '0.75rem', fontWeight: '700', opacity: 0.6, textTransform: 'uppercase', marginBottom: '8px' }}>
                                                Show this Pickup PIN
                                            </div>
                                            <div style={{ fontSize: '3.5rem', fontWeight: '800', letterSpacing: '8px', fontFamily: 'monospace' }}>
                                                {pin}
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#ff453a', marginBottom: '8px' }}>
                                                EXPIRES IN
                                            </div>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>
                                                {Math.max(0, Math.floor((firstOrder.reservationExpiry - now) / (1000 * 60 * 60)))}h
                                                <span style={{ fontSize: '1rem', opacity: 0.6 }}> {Math.floor(((firstOrder.reservationExpiry - now) % (1000 * 60 * 60)) / (1000 * 60))}m</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {isPending && (
                                    <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#86868b', textAlign: 'center' }}>
                                        The Receiver (NGO/Admin) must enter this PIN into their Logistics Hub to verify.
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default MyOrders;


--- FILE: src/views/NGODashboard.jsx ---
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import InterventionHub from '../components/InterventionHub';

// --- Re-designed NGO Layout Modules ---

const DashboardHome = ({ totalDonations, activeMissions, fuelSaved, orders, items }) => (
    <div className="animate-fade-in">
        <header style={{ marginBottom: '48px' }}>
            <h1 style={{ fontSize: '3.5rem', fontWeight: '800', letterSpacing: '-0.05em', marginBottom: '12px' }}>Operational Hub.</h1>
            <p style={{ color: '#86868b', fontSize: '1.4rem' }}>Unified logistics and mission oversight for the campus.</p>
        </header>

        {/* SIDE-BY-SIDE MAIN GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '40px', alignItems: 'start' }}>

            {/* LEFT: Activity & Stats */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                {/* Stats Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
                    <div className="apple-card" style={{ padding: '32px', border: 'none', background: '#f0fdf4' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>📦</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', color: '#15803d' }}>{totalDonations}</div>
                        <div className="label" style={{ color: '#166534', margin: 0 }}>Items Collected</div>
                    </div>
                    <div className="apple-card" style={{ padding: '32px', border: 'none', background: '#eef2ff' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🚀</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', color: '#4338ca' }}>{activeMissions}</div>
                        <div className="label" style={{ color: '#3730a3', margin: 0 }}>Active Needs</div>
                    </div>
                    <div className="apple-card" style={{ padding: '32px', border: 'none', background: '#fff7ed' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>⛽</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', color: '#c2410c' }}>{fuelSaved}km</div>
                        <div className="label" style={{ color: '#9a3412', margin: 0 }}>CO₂ Mitigation</div>
                    </div>
                </div>

                {/* Logistics Table */}
                <div className="apple-card" style={{ padding: '0', border: 'none', boxShadow: 'var(--shadow-premium)', overflow: 'hidden' }}>
                    <div style={{ padding: '24px 32px', borderBottom: '1px solid #f2f2f7', background: 'white' }}>
                        <h3 style={{ margin: 0, fontSize: '1.4rem', fontWeight: '800' }}>Live Logbook</h3>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead style={{ background: '#fbfbfd' }}>
                                <tr>
                                    <th style={{ padding: '20px 32px', fontSize: '0.8rem', color: '#86868b', textTransform: 'uppercase' }}>Token</th>
                                    <th style={{ padding: '20px 32px', fontSize: '0.8rem', color: '#86868b', textTransform: 'uppercase' }}>Item</th>
                                    <th style={{ padding: '20px 32px', fontSize: '0.8rem', color: '#86868b', textTransform: 'uppercase' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.slice().reverse().slice(0, 6).map(order => {
                                    const item = items.find(i => i.id === order.itemId);
                                    return (
                                        <tr key={order.id} style={{ borderBottom: '1px solid #f2f2f7' }}>
                                            <td style={{ padding: '20px 32px', fontFamily: 'monospace', color: '#86868b' }}>#{order.id.slice(-6).toUpperCase()}</td>
                                            <td style={{ padding: '20px 32px', fontWeight: '700' }}>{item?.title || 'Unknown Item'}</td>
                                            <td style={{ padding: '20px 32px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: order.status === 'COMPLETED' ? '#10b981' : '#f59e0b' }}></div>
                                                    <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>{order.status}</span>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* RIGHT: Quick Controls & Alert Card */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <div className="apple-card" style={{ padding: '40px', background: '#1d1d1f', color: 'white', border: 'none' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>⚡</div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Verify Batch</h3>
                    <p style={{ opacity: 0.7, marginBottom: '24px' }}>Found a student with a PIN? Verify the transaction instantly.</p>
                    <button className="btn-apple" style={{ background: 'white', color: 'black', width: '100%' }}>Launch Scanner</button>
                </div>

                <div className="apple-card" style={{ padding: '32px', border: '1px solid #f2f2f7', background: 'white' }}>
                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: '800' }}>NGO Profile</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#34c759', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '800' }}>SF</div>
                        <div>
                            <div style={{ fontWeight: '800' }}>Sunshine Foundation</div>
                            <div style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: '700' }}>✓ VERIFIED PARTNER</div>
                        </div>
                    </div>
                    <div style={{ borderTop: '1px solid #f2f2f7', paddingTop: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontSize: '0.9rem', color: '#86868b' }}>Reputation</span>
                            <span style={{ fontWeight: '800' }}>4.9/5.0</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.9rem', color: '#86868b' }}>Response Time</span>
                            <span style={{ fontWeight: '800' }}>&lt; 15 mins</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
);

const MissionsView = ({ missions, user, setIsCreateModalOpen }) => (
    <div className="animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '56px' }}>
            <div>
                <h1 style={{ fontSize: '3.5rem', fontWeight: '800', letterSpacing: '-0.05em', marginBottom: '12px' }}>Needs & Missions.</h1>
                <p style={{ color: '#86868b', fontSize: '1.4rem' }}>Broadcast your requirements to the campus student body.</p>
            </div>
            <button className="btn-apple" style={{ background: '#1d1d1f' }} onClick={() => setIsCreateModalOpen(true)}>+ New Campaign</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
            {missions.filter(m => m.ngoName === user.name).map(m => (
                <div key={m.id} className="market-card" style={{ padding: '48px', background: 'white', border: 'none', boxShadow: 'var(--shadow-premium)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
                        <div className="glass-badge" style={{ background: m.status === 'ACTIVE' ? '#f0fdf4' : '#fff7ed', color: m.status === 'ACTIVE' ? '#15803d' : '#c2410c' }}>
                            {m.status.replace('_', ' ')}
                        </div>
                        <div style={{ fontWeight: '800', color: '#86868b' }}>TARGET: {m.target} ITEMS</div>
                    </div>

                    <h3 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '20px' }}>{m.title}</h3>

                    <div style={{ marginBottom: '32px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                            <span style={{ fontWeight: '800' }}>Progress</span>
                            <span style={{ fontWeight: '800', color: '#10b981' }}>{m.collected} / {m.target}</span>
                        </div>
                        <div style={{ height: '12px', background: '#f5f5f7', borderRadius: '6px', overflow: 'hidden' }}>
                            <div style={{
                                width: `${Math.min(100, (m.collected / m.target) * 100)}%`,
                                height: '100%',
                                background: 'linear-gradient(90deg, #10b981, #34d399)'
                            }}></div>
                        </div>
                    </div>

                    <button className="btn-apple" style={{ width: '100%', background: '#f5f5f7', color: 'black', border: '1px solid #eee' }}>View Specific Inventory</button>
                </div>
            ))}
        </div>
    </div>
);

const NGODashboard = ({ currentView }) => {
    const { missions, createMission, user, orders, items } = useAppContext();
    
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [modalStep, setModalStep] = useState(1); // Added Step state for the smooth transition

    const [title, setTitle] = useState('');
    const [target, setTarget] = useState(100);

    const handleCreate = (e) => {
        e.preventDefault();
        createMission({ title, target, ngoName: user.name, urgency: 'High' });
        // Transition to the success screen instead of using an alert
        setModalStep(2); 
    };

    const handleCloseModal = () => {
        setIsCreateModalOpen(false);
        // Reset the form silently after the modal fades out
        setTimeout(() => {
            setModalStep(1);
            setTitle('');
            setTarget(100);
        }, 300);
    };

    const completedOrders = orders.filter(o => o.status === 'COMPLETED');
    const totalDonations = items.filter(i => i.type === 'donate' && i.status === 'COMPLETED').length;
    const fuelSaved = Math.max(0, (completedOrders.length - 1) * 5);

    return (
        <div style={{ padding: '0 40px 100px' }}>
            {currentView === 'dashboard' && (
                <DashboardHome
                    totalDonations={totalDonations}
                    activeMissions={missions.filter(m => m.status === 'ACTIVE').length}
                    fuelSaved={fuelSaved}
                    orders={orders}
                    items={items}
                />
            )}
            {currentView === 'needs' && <MissionsView missions={missions} user={user} setIsCreateModalOpen={setIsCreateModalOpen} />}
            {currentView === 'scanner' && <InterventionHub />}

            {/* UPGRADED PREMIUM MODAL */}
            {isCreateModalOpen && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.4)',
                    backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex',
                    alignItems: 'center', justifyContent: 'center', padding: '20px'
                }}>
                    <div className="animate-scale-in" style={{
                        background: 'white', width: '100%', maxWidth: '500px',
                        borderRadius: '28px', position: 'relative', overflow: 'hidden',
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', padding: '48px'
                    }}>
                        {/* Fixed Absolute Close Button */}
                        <button onClick={handleCloseModal} style={{
                            position: 'absolute', top: '24px', right: '24px', width: '36px', height: '36px',
                            borderRadius: '50%', background: '#f5f5f7', border: 'none', fontSize: '1.2rem',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#86868b', transition: 'all 0.2s'
                        }}>✕</button>

                        {/* STEP 1: Form Input */}
                        {modalStep === 1 && (
                            <form onSubmit={handleCreate} className="animate-fade-in">
                                <h2 style={{ fontSize: '2.2rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>
                                    Start Mission.
                                </h2>
                                <p style={{ color: '#86868b', fontSize: '1rem', marginBottom: '32px' }}>
                                    Define what you need from the community.
                                </p>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>Campaign Title</label>
                                        <input style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none' }}
                                            placeholder="e.g. Old Coats for Local Shelter" required value={title} onChange={e => setTitle(e.target.value)} />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>Target Item Count</label>
                                        <input style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none' }}
                                            type="number" required value={target} onChange={e => setTarget(e.target.value)} />
                                    </div>
                                </div>

                                <button type="submit" style={{ 
                                    width: '100%', padding: '18px', borderRadius: '14px', background: '#10b981', 
                                    color: 'white', fontSize: '1.1rem', fontWeight: '700', border: 'none', 
                                    cursor: 'pointer', marginTop: '32px', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)' 
                                }}>
                                    Initiate Mission
                                </button>
                            </form>
                        )}

                        {/* STEP 2: Smooth Success Animation */}
                        {modalStep === 2 && (
                            <div style={{ textAlign: 'center', padding: '20px 0' }} className="animate-fade-in">
                                <div style={{ width: '80px', height: '80px', background: '#f0fdf4', color: '#10b981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', margin: '0 auto 24px' }}>✓</div>
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '12px' }}>Mission Initiated!</h2>
                                <p style={{ color: '#86868b', fontSize: '1.1rem', marginBottom: '40px' }}>
                                    Your mission has been sent to the Admin portal for verification. It will appear on the student marketplace once approved.
                                </p>
                                <button style={{ width: '100%', padding: '18px', borderRadius: '14px', background: '#f1f5f9', color: '#1e293b', fontSize: '1.1rem', fontWeight: '700', border: 'none', cursor: 'pointer' }} onClick={handleCloseModal}>
                                    Done
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NGODashboard;

--- FILE: src/views/NodeManager.jsx ---
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const NodeManager = () => {
    const {
        transactions, setTransactions,
        activePass, setActivePass
    } = useAppContext();
    const [scanMode, setScanMode] = useState(null); // 'drop' or 'pick'

    const handleVerify = (trId) => {
        if (!activePass) {
            alert("❌ ERROR: No active Student Pickup PIN found. Student must generate a PIN first.");
            return;
        }

        const inputPin = prompt(`🔐 SECURE HANDSHAKE: Enter student PIN for ${activePass.item}`);

        if (inputPin === String(activePass.pin)) {
            alert('✅ VERIFIED: PIN matches Student Pass. Item accepted into Node inventory.');
            setTransactions(prev => prev.map(t => t.id === trId ? { ...t, status: 'ready_for_pickup' } : t));
            setActivePass(null); // Clear pass after verification
        } else {
            alert("❌ INVALID PIN: Handshake failed. Please check the Student Dashboard.");
        }
    };

    if (scanMode) {
        return (
            <div className="animate-fade-in" style={{ height: '70vh', display: 'flex', flexDirection: 'column' }}>
                <header style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button className="btn btn-secondary" onClick={() => setScanMode(null)}>←</button>
                    <h2>Scanning {scanMode === 'drop' ? 'Drop-off' : 'Collection'}</h2>
                </header>

                <div style={{
                    flex: 1,
                    background: '#000',
                    borderRadius: '24px',
                    border: '4px solid var(--primary)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <div style={{
                        width: '200px',
                        height: '200px',
                        border: '2px solid var(--primary)',
                        boxShadow: '0 0 50px rgba(99, 102, 241, 0.5)',
                        position: 'relative'
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            left: '0',
                            width: '100%',
                            height: '2px',
                            background: 'var(--primary)',
                            animation: 'scan 2s linear infinite'
                        }}></div>
                    </div>
                    <p style={{ position: 'absolute', bottom: '40px', color: '#fff' }}>Align QR Code within frame</p>
                </div>

                <style>{`
          @keyframes scan {
            0% { top: 0; }
            100% { top: 100%; }
          }
        `}</style>

                <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => {
                    if (transactions.length > 0) {
                        handleVerify(transactions[0].id);
                        setScanMode(null);
                    } else {
                        alert('No pending transactions to verify.');
                        setScanMode(null);
                    }
                }}>
                    Simulate Successful Scan
                </button>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '24px' }}>
                <h2 className="text-gradient">Node Dashboard</h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Manager Portal: Node #1 (Canteen)</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                <button
                    className="glass-card"
                    style={{ padding: '24px', textAlign: 'center', background: 'var(--glass)' }}
                    onClick={() => setScanMode('drop')}
                >
                    <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '8px' }}>📥</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: '700' }}>ACCEPT DROP</span>
                </button>
                <button
                    className="glass-card"
                    style={{ padding: '24px', textAlign: 'center', background: 'var(--glass)' }}
                    onClick={() => setScanMode('pick')}
                >
                    <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '8px' }}>📤</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: '700' }}>RELEASE ITEM</span>
                </button>
            </div>

            <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>Active Inventory ({transactions.length})</h3>

            <div style={{ display: 'grid', gap: '12px' }}>
                {transactions.map(tr => (
                    <div key={tr.id} className="glass-card" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>TRX #{tr.id.slice(-4)}</p>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                {tr.status.replace(/_/g, ' ').toUpperCase()}
                            </p>
                        </div>
                        {tr.status === 'pending_dropoff' && (
                            <button
                                className="btn btn-primary"
                                style={{ fontSize: '0.7rem', padding: '6px 12px' }}
                                onClick={() => handleVerify(tr.id)}
                            >
                                Verify
                            </button>
                        )}
                    </div>
                ))}
                {transactions.length === 0 && (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>
                        No pending transactions at this Node.
                    </p>
                )}
            </div>
        </div>
    );
};

export default NodeManager;


--- FILE: src/views/RedeemStore.jsx ---
import React from 'react';
import { useAppContext } from '../context/AppContext';

const RedeemStore = () => {
    const { user } = useAppContext();
    const rewards = [
        { id: 1, title: 'Free Coffee at SIT Cafe', cost: 100, icon: '☕', provider: 'SIT Campus Cafe' },
        { id: 2, title: 'Gym Membership (1 Month)', cost: 500, icon: '🏋️', provider: 'Symbiosis Sports Center' },
        { id: 3, title: 'Late Fee Waiver (₹200)', cost: 300, icon: '📚', provider: 'SIT Central Library' },
        { id: 4, title: 'Print Credits (50 Pages)', cost: 150, icon: '🖨️', provider: 'SIT IT Services' }
    ];

    return (
        <div className="animate-fade-in" style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
            <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '8px' }}>Redeem Store.</h1>
                    <p style={{ color: '#86868b', fontSize: '1.2rem' }}>Exchange your hard-earned Karma Coins for rewards.</p>
                </div>
                <div className="apple-card" style={{ padding: '12px 24px', background: '#fff7ed', border: '1px solid #ffedd5', borderRadius: '40px' }}>
                    <span style={{ fontWeight: '800', color: '#c2410c' }}>₵ {user.karmaCoins} Available</span>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {rewards.map(reward => (
                    <div key={reward.id} className="apple-card hover-lift" style={{ padding: '32px', textAlign: 'center' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{reward.icon}</div>
                        <h3 style={{ margin: '0 0 4px 0' }}>{reward.title}</h3>
                        <p style={{ color: '#86868b', fontSize: '0.9rem', marginBottom: '24px' }}>by {reward.provider}</p>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
                            <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#c2410c' }}>₵ {reward.cost}</span>
                        </div>

                        <button
                            className="btn-apple"
                            style={{
                                width: '100%',
                                background: user.karmaCoins >= reward.cost ? '#c2410c' : '#f5f5f7',
                                color: user.karmaCoins >= reward.cost ? 'white' : '#86868b'
                            }}
                            disabled={user.karmaCoins < reward.cost}
                        >
                            {user.karmaCoins >= reward.cost ? 'Redeem Now' : 'Not Enough Coins'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RedeemStore;


--- FILE: src/views/RoleSelection.jsx ---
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


--- FILE: src/views/ShopkeeperView.jsx ---
import React, { useState } from 'react';

const ShopkeeperView = () => {
    const [sold, setSold] = useState(false);

    return (
        <div style={{
            maxWidth: '480px',
            margin: '0 auto',
            background: '#fbfbfd',
            minHeight: '100vh',
            padding: '24px',
            fontFamily: '-apple-system, system-ui, sans-serif'
        }}>
            <header style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '40px' }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📦</div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.03em' }}>CampusCycle B2B</h1>
                <p style={{ color: '#86868b' }}>Liquidation Channel • Batch #402</p>
            </header>

            {sold ? (
                <div className="apple-card animate-fade-in" style={{ textAlign: 'center', padding: '60px 24px' }}>
                    <span style={{ fontSize: '3rem', display: 'block', marginBottom: '20px' }}>🎉</span>
                    <h2 style={{ marginBottom: '12px' }}>Inventory Secured!</h2>
                    <p style={{ color: '#86868b' }}>A lot of 5 Grade-B items has been assigned to your shop ID #832. Pickup ready tomorrow.</p>
                    <button
                        className="btn-apple"
                        style={{ marginTop: '32px', width: '100%' }}
                        onClick={() => window.close()}
                    >
                        Close Portal
                    </button>
                </div>
            ) : (
                <div className="animate-fade-in">
                    <div className="apple-card" style={{ padding: '0', overflow: 'hidden', marginBottom: '32px' }}>
                        <div style={{ height: '200px', display: 'flex', gap: '4px' }}>
                            <img src="https://images.unsplash.com/photo-1588359348347-9bc6cbb6cf97?auto=format&fit=crop&q=80&w=200" style={{ width: '50%', height: '100%', objectFit: 'cover' }} alt="" />
                            <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=200" style={{ width: '50%', height: '100%', objectFit: 'cover' }} alt="" />
                        </div>
                        <div style={{ padding: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                <span className="role-badge" style={{ background: '#f5f5f7' }}>LOT #402</span>
                                <span style={{ color: '#10b981', fontWeight: '700' }}>Ends in 2h 45m</span>
                            </div>
                            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Mixed Apparel: 5 Items (Grade B)</h2>
                            <p style={{ color: '#86868b', fontSize: '0.9rem', marginBottom: '24px' }}>
                                Verified campus-node returns. Assorted sizes. Ready for secondary market sale.
                            </p>

                            <div style={{ background: '#f5f5f7', padding: '16px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <p style={{ fontSize: '0.75rem', color: '#86868b', textTransform: 'uppercase' }}>Current Bid</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>₹800.00</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: '0.75rem', color: '#86868b', textTransform: 'uppercase' }}>Items</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>5</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button
                        className="btn-apple"
                        style={{ width: '100%', padding: '20px', fontSize: '1.2rem', boxShadow: '0 10px 30px rgba(0,113,227,0.3)' }}
                        onClick={() => setSold(true)}
                    >
                        Accept Batch for ₹800
                    </button>

                    <p style={{ textAlign: 'center', color: '#86868b', fontSize: '0.8rem', marginTop: '24px' }}>
                        Exclusive campus liquidation link. Do not share.
                    </p>
                </div>
            )}
        </div>
    );
};

export default ShopkeeperView;


--- FILE: src/views/StudentDashboard.jsx ---
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import SmartSellWizard from '../components/SmartSellWizard';
import CartDrawer from '../components/CartDrawer';

const StudentDashboard = () => {
    const { user, items } = useAppContext();
    const navigate = useNavigate();
    const [isSellWizardOpen, setIsSellWizardOpen] = useState(false);
    const [wizardPath, setWizardPath] = useState(null); // 'flash', 'thrift', 'donate'
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cart, setCart] = useState([]);

    const addToCart = (item) => {
        if (cart.find(i => i.id === item.id)) {
            alert('Item already in bag.');
            return;
        }
        setCart(prev => [...prev, item]);
        setIsCartOpen(true);
    };

    const openWizard = (path) => {
        setWizardPath(path);
        setIsSellWizardOpen(true);
    };

    const activeItems = items.filter(item => item.status === 'ACTIVE');
    const flashItems = activeItems.filter(item => item.type === 'flash');
    const thriftItems = activeItems.filter(item => item.type === 'thrift');

    const calculateTimeLeft = (deadline) => {
        const diff = new Date(deadline) - new Date();
        if (diff <= 0) return 'Expired';
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        return `${hours}h ${mins}m left`;
    };

    return (
        <div className="student-dashboard animate-fade-in" style={{ padding: '0 40px 100px' }}>
            {/* Header / Impact Hub */}
            <div style={{ padding: '48px 0', borderBottom: '1px solid #f2f2f7', marginBottom: '48px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
                    <div>
                        <h1 style={{ fontSize: '3rem', fontWeight: '800', letterSpacing: '-0.05em', marginBottom: '8px' }}>
                            Welcome back, <span style={{ color: '#0071e3' }}>{user?.name?.split(' ')[0]}</span>
                        </h1>
                        <p style={{ color: '#86868b', fontSize: '1.2rem' }}>You've saved {user?.co2Saved}kg of CO2 this semester. Amazing.</p>
                    </div>
                    <div onClick={() => setIsCartOpen(true)} className="apple-card hover-lift" style={{
                        padding: '16px 28px', borderRadius: '40px', cursor: 'pointer', display: 'flex', gap: '12px', alignItems: 'center',
                        background: 'black', color: 'white'
                    }}>
                        <span style={{ fontSize: '1.4rem' }}>🛒</span>
                        <span style={{ fontWeight: '800', fontSize: '1.1rem' }}>My Bag ({cart.length})</span>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                    <div className="apple-card hover-lift" style={{ padding: '32px', background: '#f0fdf4', border: 'none' }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#10b981', marginBottom: '16px' }}>PLANET IMPACT</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#166534' }}>{user?.co2Saved}kg CO₂</div>
                        <div style={{ height: '6px', background: 'rgba(22, 101, 52, 0.1)', borderRadius: '3px', margin: '20px 0' }}>
                            <div style={{ width: '75%', height: '100%', background: '#10b981', borderRadius: '3px' }}></div>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: '#166534', fontWeight: '600' }}>Equivalent to 4 campus trees planted</p>
                    </div>

                    <div className="apple-card hover-lift" style={{ padding: '32px', background: '#fff7ed', border: 'none' }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#f97316', marginBottom: '16px' }}>KARMA WALLET</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#9a3412' }}>₵{user?.karmaCoins}</div>
                        <button className="btn-apple" onClick={() => navigate('/redeem')} style={{ marginTop: '20px', background: '#f97316', padding: '10px 20px', fontSize: '0.9rem' }}>Redeem Coins</button>
                    </div>

                    <div className="apple-card hover-lift" style={{ padding: '32px', background: '#eef2ff', border: 'none' }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#6366f1', marginBottom: '16px' }}>CAMPUS RANK</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#3730a3' }}>Top 1%</div>
                        <p style={{ marginTop: '20px', fontWeight: '700', color: '#3730a3' }}>Eco-Champion Elite Tier</p>
                    </div>
                </div>
            </div>

            {/* Quick Actions Card Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '80px' }}>
                <div onClick={() => openWizard('thrift')} className="apple-card hover-lift" style={{ padding: '40px', background: '#1d1d1f', color: 'white', textAlign: 'center', cursor: 'pointer' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🛍️</div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Bazaar Thrift</h3>
                    <p style={{ opacity: 0.6, marginTop: '8px' }}>List your item for sale in the peer-to-peer bazaar.</p>
                </div>
                <div onClick={() => openWizard('flash')} className="apple-card hover-lift" style={{ padding: '40px', background: '#0071e3', color: 'white', textAlign: 'center', cursor: 'pointer' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>⚡</div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Flash Return</h3>
                    <p style={{ opacity: 0.8, marginTop: '8px' }}>Recover cash instantly for items under ₹5,000.</p>
                </div>
                <div onClick={() => openWizard('donate')} className="apple-card hover-lift" style={{ padding: '40px', background: '#10b981', color: 'white', textAlign: 'center', cursor: 'pointer' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🤝</div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Donate / Karma</h3>
                    <p style={{ opacity: 0.8, marginTop: '8px' }}>Give directly to NGO missions for Karma Coins.</p>
                </div>
            </div>

            {/* SECTION 1: FLASH RETURNS (Fixed Grid Layout) */}
            <div style={{ marginBottom: '80px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
                    <div style={{ background: '#ff3b30', color: 'white', padding: '12px', borderRadius: '12px', fontSize: '1.5rem' }}>⚡</div>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', margin: 0 }}>Flash Deals.</h2>
                        <p style={{ color: '#86868b', fontSize: '1.1rem' }}>High-urgency items departing campus soon. Verified by Admin.</p>
                    </div>
                </div>

                {flashItems.length === 0 ? (
                    <div className="apple-card" style={{ padding: '60px', textAlign: 'center', opacity: 0.6, background: '#fff5f5' }}>
                        <p>No active flash deals right now. Check back later!</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
                        {flashItems.map(item => (
                            <div key={item.id} className="market-card apple-card" style={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                                {/* Locked Image Container */}
                                <div style={{ width: '100%', height: '240px', position: 'relative' }}>
                                    <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <div style={{ position: 'absolute', bottom: '12px', left: '12px' }}>
                                        <div style={{ background: '#ff3b30', color: 'white', padding: '4px 10px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700' }}>
                                            ⏱️ {calculateTimeLeft(item.returnDeadline)}
                                        </div>
                                    </div>
                                    <div style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'rgba(255,255,255,0.9)', padding: '4px 10px', borderRadius: '8px', fontWeight: '800' }}>
                                        ₹{item.price.toLocaleString()}
                                    </div>
                                </div>
                                {/* Content Container aligned perfectly */}
                                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <h3 style={{ margin: '0 0 8px 0', fontSize: '1.2rem', fontWeight: '800' }}>{item.title}</h3>
                                    <p style={{ fontSize: '0.85rem', color: '#86868b', marginBottom: '20px' }}>Admin Verified Receipt ✓</p>

                                    {/* Auto-margin pushes the button to the absolute bottom */}
                                    <div style={{ marginTop: 'auto' }}>
                                        <button className="btn-apple" onClick={() => addToCart(item)} style={{ width: '100%', padding: '16px', fontWeight: '800', background: '#ff3b30' }}>
                                            Snag Deal
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* SECTION 2: BAZAAR THRIFT (Fixed Grid Layout) */}
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
                    <div style={{ background: '#0071e3', color: 'white', padding: '12px', borderRadius: '12px', fontSize: '1.5rem' }}>🛍️</div>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', margin: 0 }}>Bazaar Thrift.</h2>
                        <p style={{ color: '#86868b', fontSize: '1.1rem' }}>Standard peer-to-peer marketplace items.</p>
                    </div>
                </div>

                {thriftItems.length === 0 ? (
                    <div className="apple-card" style={{ padding: '60px', textAlign: 'center', opacity: 0.6 }}>
                        <p>Marketplace is quiet. List something to see it here!</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
                        {thriftItems.map(item => (
                            <div key={item.id} className="market-card apple-card" style={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                                {/* Locked Image Container */}
                                <div style={{ width: '100%', height: '240px', position: 'relative' }}>
                                    <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <div style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'rgba(255,255,255,0.9)', padding: '4px 10px', borderRadius: '8px', fontWeight: '800' }}>
                                        ₹{item.price.toLocaleString()}
                                    </div>
                                </div>
                                {/* Content Container aligned perfectly */}
                                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <h3 style={{ margin: '0 0 8px 0', fontSize: '1.2rem', fontWeight: '800' }}>{item.title}</h3>
                                    <p style={{ fontSize: '0.85rem', color: '#86868b', marginBottom: '20px' }}>Condition: {item.condition}</p>

                                    {/* Auto-margin pushes the button to the absolute bottom */}
                                    <div style={{ marginTop: 'auto' }}>
                                        <button className="btn-apple" onClick={() => addToCart(item)} style={{ width: '100%', padding: '16px', fontWeight: '800' }}>
                                            Add to Bag
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {isSellWizardOpen && <SmartSellWizard initialPath={wizardPath} onClose={() => setIsSellWizardOpen(false)} />}
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cart={cart} setCart={setCart} />
        </div>
    );
};

export default StudentDashboard;

--- FILE: src/views/ZoneA.jsx ---
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const ZoneA = ({ onBuy }) => {
    const { items } = useAppContext();
    const flashItems = items.filter(i => i.zone === 'A' && i.status === 'available');

    const [showSwipeModal, setShowSwipeModal] = useState(false);
    const [isListing, setIsListing] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [scanResult, setScanResult] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const activeSwipeItem = flashItems[currentIndex];

    const handleSwipe = (direction) => {
        if (direction === 'right') {
            setShowSwipeModal(false);
            onBuy(activeSwipeItem);
        } else if (currentIndex < flashItems.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            setShowSwipeModal(false);
            setCurrentIndex(0);
        }
    };

    const handleVerify = () => {
        setAnalyzing(true);
        setScanResult(null);
        setTimeout(() => {
            setAnalyzing(false);
            setScanResult({
                model: 'iPhone 13 Pro',
                condition: 'Open Box - Like New',
                offer: 55000,
                verification: 'Verified Authentic'
            });
        }, 2200);
    };

    if (isListing) {
        return (
            <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
                <header style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button className="btn-apple" style={{ background: '#f5f5f7', color: 'var(--text)', padding: '8px 16px' }} onClick={() => { setIsListing(false); setScanResult(null); }}>← Back</button>
                    <h1 className="section-title" style={{ marginBottom: 0 }}>List Verified Item</h1>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: scanResult ? '1fr 1fr' : '1fr', gap: '40px' }}>
                    <div className="apple-card">
                        <p style={{ marginBottom: '24px', fontSize: '1.1rem', color: '#86868b' }}>
                            Upload purchase documentation for automated condition verification.
                        </p>
                        <div style={{
                            height: '300px',
                            background: '#fbfbfd',
                            border: '2px dashed #d2d2d7',
                            borderRadius: '20px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '16px',
                            marginBottom: '32px',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <span style={{ fontSize: '3rem' }}>📄</span>
                            <span style={{ fontWeight: '500' }}>{analyzing ? 'Analyzing Documentation...' : 'Drag and drop invoice'}</span>
                        </div>
                        {!scanResult && (
                            <button className="btn-apple" style={{ width: '100%' }} onClick={handleVerify} disabled={analyzing}>
                                {analyzing ? 'Verifying...' : 'Initiate Verification'}
                            </button>
                        )}
                    </div>

                    {scanResult && (
                        <div className="apple-card animate-fade-in" style={{ background: 'rgba(240, 253, 244, 0.5)', border: '1px solid #bbf7d0' }}>
                            <div style={{ marginBottom: '24px' }}>
                                <span className="role-badge" style={{ background: '#dcfce7', color: '#166534', marginBottom: '8px', display: 'inline-block' }}>
                                    SYSTEM VERIFIED
                                </span>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>{scanResult.model} Verified</h2>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Condition:</span>
                                    <span style={{ fontWeight: '600' }}>{scanResult.condition}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Market Value:</span>
                                    <span style={{ fontWeight: '600', color: '#0071e3' }}>₹{scanResult.offer}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#86868b' }}>Status:</span>
                                    <span style={{ fontWeight: '600' }}>{scanResult.verification}</span>
                                </div>
                            </div>

                            <button className="btn-apple" style={{ width: '100%' }} onClick={() => { setIsListing(false); setScanResult(null); }}>
                                Confirm & Publish
                            </button>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
            <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="section-title" style={{ marginBottom: '8px' }}>⚡ Flash Return</h1>
                    <p style={{ color: '#86868b' }}>Authorized high-velocity resale. Items expire in 24 hours.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn-apple" style={{ background: 'linear-gradient(135deg, #0071e3, #00c6ff)' }} onClick={() => setShowSwipeModal(true)}>
                        ✨ Discovery Mode
                    </button>
                    <button className="btn-apple" style={{ background: '#f5f5f7', color: 'var(--text)' }} onClick={() => setIsListing(true)}>
                        List Item
                    </button>
                </div>
            </header>

            {/* Shopping Cart Style List View */}
            <div className="apple-card" style={{ padding: '0', overflow: 'hidden' }}>
                {flashItems.length > 0 ? (
                    flashItems.map((item, idx) => {
                        const hoursLeft = item.expiryTime || 24;
                        const isUrgent = hoursLeft < 3;
                        const displayTime = hoursLeft > 1 ? `${Math.floor(hoursLeft)}h ${Math.round((hoursLeft % 1) * 60)}m` : `${Math.round(hoursLeft * 60)}m`;

                        return (
                            <div key={item.id} style={{
                                display: 'flex',
                                padding: '24px',
                                borderBottom: idx === flashItems.length - 1 ? 'none' : '1px solid #f5f5f7',
                                alignItems: 'center',
                                gap: '24px',
                                background: isUrgent ? 'rgba(254, 226, 226, 0.2)' : 'transparent'
                            }}>
                                <img src={item.image} style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} alt="" />
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                        <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{item.name}</h3>
                                        <span className="role-badge" style={{ fontSize: '0.65rem', background: '#e0f2fe', color: '#0369a1' }}>VERIFIED</span>
                                        {isUrgent && <span className="role-badge" style={{ fontSize: '0.65rem', background: '#fee2e2', color: '#b91c1c' }}>ENDS SOON</span>}
                                    </div>
                                    <p style={{ color: '#86868b', fontSize: '0.9rem', marginBottom: '8px' }}>{item.description}</p>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        fontSize: '0.9rem',
                                        color: '#ef4444',
                                        fontWeight: '800',
                                        background: 'rgba(239, 68, 68, 0.1)',
                                        padding: '4px 12px',
                                        borderRadius: '8px',
                                        width: 'fit-content'
                                    }}>
                                        <span>⏰ EXPIRES IN: {displayTime.toUpperCase()}</span>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right', minWidth: '150px' }}>
                                    <p style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '8px' }}>₹{item.priceRupee.toLocaleString()}</p>
                                    <button className="btn-apple" style={{ padding: '6px 16px', fontSize: '0.85rem' }} onClick={() => onBuy(item)}>
                                        Flash Buy
                                    </button>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div style={{ padding: '80px', textAlign: 'center', color: '#86868b' }}>
                        No items currently available. Try Discovery Mode.
                    </div>
                )}
            </div>

            {/* Tinder-style Discovery Modal */}
            {showSwipeModal && (
                <div className="swipe-overlay" style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', zIndex: 1000 }}>
                    <div style={{ width: '100%', maxWidth: '480px', padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', color: 'white' }}>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '700', letterSpacing: '-0.04em' }}>Flash Discovery</h2>
                            <button style={{ background: 'none', border: 'none', color: 'white', fontSize: '2rem', cursor: 'pointer' }} onClick={() => setShowSwipeModal(false)}>✕</button>
                        </div>

                        {activeSwipeItem ? (
                            <div className="apple-card animate-fade-in" style={{ padding: 0, overflow: 'hidden', background: 'white', borderRadius: '32px' }}>
                                <div style={{ height: '400px', position: 'relative' }}>
                                    <img src={activeSwipeItem.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '32px 24px', color: 'white' }}>
                                        <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '4px' }}>{activeSwipeItem.name}</h3>
                                        <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>{activeSwipeItem.condition}</p>
                                    </div>
                                </div>
                                <div style={{ padding: '32px' }}>
                                    <p style={{ color: '#1d1d1f', marginBottom: '32px', fontSize: '1.1rem', lineHeight: '1.5' }}>{activeSwipeItem.description}</p>
                                    <div style={{ display: 'flex', gap: '20px' }}>
                                        <button className="btn-apple" style={{ flex: 1, background: '#f5f5f7', color: 'var(--text)', fontSize: '1.5rem', padding: '20px' }} onClick={() => handleSwipe('left')}>✕</button>
                                        <button className="btn-apple" style={{ flex: 2, fontSize: '1.5rem', padding: '20px' }} onClick={() => handleSwipe('right')}>Intertested</button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="apple-card" style={{ padding: '60px', textAlign: 'center', background: 'white' }}>
                                <h2>All Caught Up</h2>
                                <p style={{ color: '#86868b', margin: '20px 0 32px' }}>Check back soon for new authorized listings.</p>
                                <button className="btn-apple" onClick={() => { setCurrentIndex(0); setShowSwipeModal(false); }}>Close</button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ZoneA;


--- FILE: src/views/ZoneB.jsx ---
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import SwipeDeck from '../components/SwipeDeck';

const ZoneB = ({ viewMode, onBuy }) => {
    const { items, user } = useAppContext();

    // Filter items for general bazaar grid
    const thriftItems = items.filter(i => i.zone === 'B');

    // Filter specifically for the clothing swipe deck
    const clothingItems = items.filter(i => i.zone === 'B' && i.category === 'Clothing' && i.status === 'available');

    const handleLike = (item) => {
        onBuy(item);
    };

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="section-title" style={{ marginBottom: '8px' }}>Thrift Bazaar</h1>
                    <p style={{ color: '#86868b' }}>Trade gadgets and gear with peer-to-peer coins.</p>
                </div>
                <div className="apple-card" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: 'none', border: '1px solid #f5f5f7' }}>
                    <span style={{ fontSize: '1.2rem' }}>🪙</span>
                    <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>{user.walletCoins}</span>
                </div>
            </header>

            {/* Fix 3: Handle Swipe Mode vs Grid Mode */}
            {viewMode === 'swipe' ? (
                <div style={{ height: '70vh', position: 'relative' }}>
                    <SwipeDeck
                        items={clothingItems}
                        onLike={handleLike}
                        onClose={() => { }}
                    />
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '32px' }}>
                    {thriftItems.map(item => (
                        <div key={item.id} className="apple-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ height: '200px', overflow: 'hidden' }}>
                                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ padding: '24px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                    <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{item.name}</h3>
                                    <span className="role-badge" style={{ fontSize: '0.6rem', background: '#dcfce7', color: '#15803d', fontWeight: '800' }}>PRE-LOVED</span>
                                </div>
                                <p style={{ color: '#86868b', fontSize: '0.9rem', marginBottom: '16px', height: '40px', overflow: 'hidden' }}>{item.description}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)' }}>🪙 {item.priceCoins}</span>
                                    <button
                                        className="btn-apple"
                                        style={{ padding: '8px 16px', fontSize: '0.9rem' }}
                                        onClick={() => onBuy(item)}
                                    >
                                        Buy
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <section style={{ marginTop: '60px' }}>
                <h2 className="sub-title">Active Swap Offers</h2>
                <div className="apple-card" style={{ borderLeft: '6px solid var(--primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                        <span style={{ fontSize: '2.5rem' }}>💬</span>
                        <div>
                            <p style={{ fontWeight: '600' }}>Masked Chat: Buyer #402</p>
                            <p style={{ fontSize: '0.9rem', color: '#86868b' }}>"Hey, would you swap your Keychron for my iPad Pro pencil?"</p>
                        </div>
                    </div>
                    <button className="btn-apple" style={{ background: '#f5f5f7', color: 'var(--primary)' }}>Continue Negotiation</button>
                </div>
            </section>
        </div>
    );
};

export default ZoneB;


--- FILE: src/views/ZoneC.jsx ---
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


