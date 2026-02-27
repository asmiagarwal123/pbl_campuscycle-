import { useState } from 'react';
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
import CampusStore from './views/CampusStore';

// --- Phase 1: The Landing Banner ---
const LandingPage = () => {
  const { loginAsRole, user } = useAppContext();
  const navigate = useNavigate();

  // ✨ AUTHENTICATION STATES
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const handleRoleSelect = (role) => {
    if (role === 'student') {
      setShowLogin(true); // Open the secure login modal for students
    } else {
      // Let NGO and Admin bypass for demo purposes
      const demoEmail = role === 'ngo' ? 'ngo@partner.org' : 'admin@campuscycle.local';
      loginAsRole(role, demoEmail, 'abcd1234').then(() => {
        if (role === 'ngo') navigate('/ngo');
        else if (role === 'admin') navigate('/admin');
      });
    }
  };

  // ✨ LOGIN VERIFICATION LOGIC
  const handleStudentLogin = (e) => {
    e.preventDefault();
    const emailLower = email.toLowerCase();

    // Check if the email belongs to a university
    if (emailLower.endsWith('.edu') || emailLower.endsWith('.edu.in') || emailLower.includes('sit')) {
      loginAsRole('student', emailLower, password).then(() => navigate('/dashboard')).catch((err) => {
        setAuthError(err?.message || 'Login failed.');
      });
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
      alignItems: 'center', justifyContent: 'center', background: '#fbfbfd', padding: '40px 20px'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <div style={{ display: 'inline-block', background: '#0071e3', color: 'white', padding: '8px 16px', borderRadius: '20px', fontWeight: '700', marginBottom: '24px', letterSpacing: '2px', fontSize: '0.85rem' }}>
          ENTERPRISE LOGISTICS
        </div>
        {/* clamp() dynamically scales the font so it doesn't break mobile screens */}
        <h1 style={{ fontSize: 'clamp(2.8rem, 8vw, 4.5rem)', fontWeight: '800', letterSpacing: '-0.05em', color: '#1d1d1f', margin: 0, lineHeight: 1.1 }}>
          CampusCycle <span style={{ color: '#0071e3' }}>v6.0</span>
        </h1>
        <p style={{ color: '#86868b', fontSize: 'clamp(1.1rem, 4vw, 1.4rem)', marginTop: '20px', maxWidth: '600px', margin: '20px auto 0' }}>
          The premier circular economy platform. Select your operational portal.
        </p>
      </div>

      {/* ✨ MOBILE FIX: Flexbox with wrap prevents cards from squishing! ✨ */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px', width: '100%', maxWidth: '1200px' }}>

        {/* Student Card */}
        <div className="apple-card hover-lift" onClick={() => handleRoleSelect('student')} style={{
          flex: '1 1 300px', minWidth: '300px',
          padding: '48px 40px',
          backgroundImage: 'linear-gradient(rgba(0, 113, 227, 0.4), rgba(0, 0, 0, 0.8)), url("https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800")',
          backgroundSize: 'cover', backgroundPosition: 'center', color: 'white', border: 'none',
          cursor: 'pointer', display: 'flex', flexDirection: 'column', minHeight: '380px',
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)', position: 'relative', overflow: 'hidden'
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
          flex: '1 1 300px', minWidth: '300px',
          padding: '48px 40px',
          backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.4), rgba(0, 0, 0, 0.8)), url("https://images.unsplash.com/photo-1559027615-cd99c59633d0?auto=format&fit=crop&q=80&w=800")',
          backgroundSize: 'cover', backgroundPosition: 'center', color: 'white', border: 'none',
          cursor: 'pointer', display: 'flex', flexDirection: 'column', minHeight: '380px',
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)', position: 'relative', overflow: 'hidden'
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
          flex: '1 1 300px', minWidth: '300px',
          padding: '48px 40px',
          backgroundImage: 'linear-gradient(rgba(29, 29, 31, 0.4), rgba(0, 0, 0, 0.8)), url("https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800")',
          backgroundSize: 'cover', backgroundPosition: 'center', color: 'white', border: 'none',
          cursor: 'pointer', display: 'flex', flexDirection: 'column', minHeight: '380px',
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)', position: 'relative', overflow: 'hidden'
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

      {/* THE SECURE .EDU LOGIN MODAL */}
      {showLogin && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="animate-scale-in apple-card" style={{ background: 'white', padding: '48px', width: '100%', maxWidth: '420px', borderRadius: '24px', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
            <button onClick={() => { setShowLogin(false); setAuthError(''); setEmail(''); setPassword(''); }} style={{ position: 'absolute', top: '24px', right: '24px', background: '#f5f5f7', border: 'none', fontSize: '1.2rem', cursor: 'pointer', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#86868b' }}>✕</button>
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
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => { setPassword(e.target.value); setAuthError(''); }}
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

// --- ✨ NEW PORTAL SHELL WITH HAMBURGER MENU ✨ ---
const PortalShell = ({ children, roleRequired }) => {
  const { user } = useAppContext();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!user) return <Navigate to="/" />;
  if (user.role !== roleRequired) return <Navigate to="/" />;

  return (
    <div className="app-container dashboard-container" style={{ position: 'relative' }}>
      
      {/* 1. The Mobile Hamburger Button */}
      <button 
        className="mobile-hamburger" 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? '✕' : '☰'}
      </button>

      {/* 2. The Dark Overlay (click to close menu) */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-overlay" 
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* 3. The Sidebar Wrapper */}
      <div className={`sidebar-wrapper ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
        <Sidebar />
      </div>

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
      <Route path="/store" element={<PortalShell roleRequired="student"><CampusStore /></PortalShell>} />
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