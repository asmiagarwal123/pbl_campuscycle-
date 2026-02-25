import React, { useState, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useAppContext } from './context/AppContext';
import Sidebar from './components/Sidebar';
import RoleSelection from './views/RoleSelection';
import StudentDashboard from './views/StudentDashboard';
import NGODashboard from './views/NGODashboard';
import AdminDashboard from './views/AdminDashboard';
import ZoneA from './views/ZoneA';
import ZoneB from './views/ZoneB';
import ZoneC from './views/ZoneC';
import TopNav from './components/TopNav';
import MyOrders from './views/MyOrders';
import ShopkeeperView from './views/ShopkeeperView';
import RedeemStore from './views/RedeemStore';

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast-container ${type}`}>
      <div className="toast-content">
        <span>{type === 'success' ? '✅' : '⚠️'}</span>
        {message}
      </div>
    </div>
  );
};

// Reusable Modal Components
const Modal = ({ isOpen, children, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

const SuccessModal = ({ isOpen, message, nextLabel, onNext, onClose }) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <div className="success-icon">✓</div>
    <h2 className="modal-title">Success!</h2>
    <p className="modal-desc">{message}</p>
    <button className="btn-apple" style={{ width: '100%' }} onClick={onNext}>
      {nextLabel || 'Continue'}
    </button>
  </Modal>
);

const TicketModal = ({ isOpen, ticket, onClose }) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <div className="ticket-container">
      <div className="ticket-name">{ticket?.name}</div>
      <div style={{ color: '#86868b', fontSize: '0.8rem' }}>REDEEMABLE AT CAMPUS OUTLETS</div>
      <div className="ticket-code">{ticket?.code}</div>
      <p style={{ fontSize: '0.85rem', color: '#86868b' }}>Show this at checkout to claim reward.</p>
    </div>
    <button className="btn-apple" style={{ width: '100%', marginTop: '24px' }} onClick={onClose}>
      Got it
    </button>
  </Modal>
);

const ContactSellerModal = ({ isOpen, item, onChat, onClose }) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <div className="success-icon" style={{ background: '#f5f3ff', color: '#7c3aed' }}>👤</div>
    <h2 className="modal-title">Contact Seller</h2>
    <p className="modal-desc">
      Seller: <strong>Masked User #402</strong><br />
      Price: <strong>₹{item?.priceRupee?.toLocaleString()}</strong>
    </p>
    <button className="btn-apple" style={{ width: '100%', background: '#7c3aed' }} onClick={onChat}>
      Start Chat
    </button>
  </Modal>
);

const DonationFormModal = ({ isOpen, wish, onConfirm, onClose }) => {
  const [qty, setQty] = useState(1);
  const [checked, setChecked] = useState(false);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="modal-title">Donate {wish?.category}</h2>
      <p className="modal-desc">Supporting: {wish?.ngoName}</p>

      <div style={{ textAlign: 'left', marginBottom: '8px', fontSize: '0.9rem', color: '#86868b' }}>Quantity to Donate</div>
      <input
        type="number"
        className="form-input"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
        min="1"
      />

      <div className="checkbox-group">
        <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
        <label>I confirm items are clean and usable.</label>
      </div>

      <button
        className="btn-apple"
        style={{ width: '100%', opacity: checked ? 1 : 0.5 }}
        disabled={!checked}
        onClick={() => onConfirm(qty)}
      >
        Confirm Donation
      </button>
    </Modal>
  );
};

const App = () => {
  const { role, setRole } = useAppContext();

  // Centralized State (v4.8 Data Bridge)
  const [chats, setChats] = useState([]);
  const [activePass, setActivePass] = useState(() => {
    try {
      const saved = localStorage.getItem('campuscycle_pass');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.error("Error parsing activePass:", e);
      return null;
    }
  });
  const [activeTicket, setActiveTicket] = useState(null);
  const [view, setView] = useState('dashboard');
  const [viewMode, setViewMode] = useState('grid');
  const [toast, setToast] = useState(null);


  // Modal States
  const [successInfo, setSuccessInfo] = useState({ open: false, msg: '', next: null });
  const [sellerInfo, setSellerInfo] = useState({ open: false, item: null });
  const [donationInfo, setDonationInfo] = useState({ open: false, wish: null });

  // The Data Bridge: Standardized Keys (v5.0 Master Refactor)
  const [campaigns, setCampaigns] = useLocalStorage('campus_campaigns', [
    { id: 'wish_1', ngoName: 'Sunshine Foundation', category: 'School Bags', target: 20, current: 24, urgency: 'High', type: 'NGO', autoStop: true, address: 'Sector 12' },
    { id: 'wish_v1', ngoName: 'Sunshine Foundation', category: 'Sort & Pack Drive', target: 10, current: 6, urgency: 'Medium', type: 'VOLUNTEER', eventDate: 'This Saturday' },
    { id: 'wish_2', ngoName: 'Govt. Primary School #4', category: 'Stationary Kits', target: 50, current: 10, urgency: 'Medium', type: 'NGO', autoStop: false, address: 'North Bloc' }
  ]);

  // Persist Active Pass
  useEffect(() => {
    localStorage.setItem('campuscycle_pass', JSON.stringify(activePass));
  }, [activePass]);

  // Logic Handlers
  const showToast = (message, type = 'success') => setToast({ message, type });

  // Logic Handlers
  const handleStartChat = (item) => {
    setSellerInfo({ open: false, item: null });
    const exists = chats.find(c => c.itemName === item.name);
    if (!exists) {
      const newChat = {
        id: Date.now(),
        seller: "Masked User #402",
        itemName: item.name,
        messages: [{ sender: 'system', text: `Interest registered for ${item.name}. Discuss price now.` }]
      };
      setChats(prev => [...prev, newChat]);
    }
    setView('chats');
  };

  const handleReturnConfirm = (item) => {
    const newPass = {
      type: 'RETURN',
      pin: Math.floor(1000 + Math.random() * 9000).toString(),
      item: item.name,
      node: 'Hostel A Gate',
      expiry: '2 Hours'
    };
    setActivePass(newPass);
    setView('otp');
  };

  const handleRedeem = (reward) => {
    setActiveTicket({ code: 'COFFEE-' + Math.floor(1000 + Math.random() * 9000), name: reward.name });
  };

  const handleGlobalSuccess = (msg, nextHandler) => {
    setSuccessInfo({ open: true, msg, next: nextHandler });
  };

  // Special Standalone View check
  if (window.location.hash === '#/shopkeeper') {
    return <ShopkeeperView />;
  }

  if (!role) {
    return <RoleSelection />;
  }

  const renderContent = () => {
    if (role === 'student') {
      if (view === 'orders') return <MyOrders onReturnConfirm={handleReturnConfirm} showToast={showToast} />;
      if (view === 'zone-a') {
        return <ZoneA onBuy={(item) => setSellerInfo({ open: true, item })} />;
      }
      if (view === 'zone-b') {
        return <ZoneB viewMode={viewMode} onBuy={(item) => handleGlobalSuccess(`"${item.name}" added to your wishlist!`, () => setSuccessInfo({ open: false }))} />;
      }
      if (view === 'zone-c') {
        return <ZoneC campaigns={campaigns} onDonate={(wish) => setDonationInfo({ open: true, wish })} />;
      }
      if (view === 'redeem') return <RedeemStore onRedeem={handleRedeem} />;
      if (view === 'otp') return <StudentDashboard showToast={showToast} showOtp={true} activePass={activePass} setActivePass={setActivePass} setActiveTab={setView} />;
      if (view === 'chats') {
        return (
          <div className="animate-fade-in" style={{ padding: '24px' }}>
            <h1 className="section-title">Messages</h1>
            {chats.length === 0 ? (
              <div className="apple-card">No active chats. Start one from the market!</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {chats.map(chat => (
                  <div key={chat.id} className="apple-card" style={{ cursor: 'pointer', border: '1px solid #eee' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3 style={{ margin: 0 }}>{chat.itemName}</h3>
                      <span className="role-badge" style={{ background: '#f5f3ff', color: '#7c3aed' }}>{chat.seller}</span>
                    </div>
                    <p style={{ color: '#86868b', fontSize: '0.9rem', marginTop: '8px' }}>
                      {chat.messages[chat.messages.length - 1].text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      }
      return <StudentDashboard activePass={activePass} setActivePass={setActivePass} setActiveTab={setView} />;
    }

    switch (role) {
      case 'ngo': return <NGODashboard campaigns={campaigns} setCampaigns={setCampaigns} showToast={showToast} currentView={view} setCurrentView={setView} />;
      case 'admin': return <AdminDashboard showToast={showToast} view={view} />;
      default: return <RoleSelection />;
    }
  };

  // The App Shell
  if (role === 'ngo') {
    return (
      <div className="ngo-portal-standalone">
        <NGODashboard
          campaigns={campaigns}
          setCampaigns={setCampaigns}
          showToast={showToast}
          currentView={view}
          setCurrentView={setView}
        />

        {/* Global Components needed in NGO portal */}
        <SuccessModal
          isOpen={successInfo.open}
          message={successInfo.msg}
          onNext={successInfo.next}
          onClose={() => setSuccessInfo({ ...successInfo, open: false })}
        />
        {toast && (
          <div className={`toast-container ${toast.type}`}>
            <div className="toast-content" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>{toast.type === 'success' ? '✅' : '❌'}</span>
              <span>{toast.message}</span>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="app-container">
      <Sidebar view={view} setView={setView} role={role} setRole={setRole} />
      <main className="main-content">
        {role === 'student' && <TopNav viewMode={viewMode} setViewMode={setViewMode} />}
        {renderContent()}
      </main>

      {/* Global Modals */}
      <SuccessModal
        isOpen={successInfo.open}
        message={successInfo.msg}
        onNext={successInfo.next}
        onClose={() => setSuccessInfo({ ...successInfo, open: false })}
      />

      <TicketModal
        isOpen={!!activeTicket}
        ticket={activeTicket}
        onClose={() => setActiveTicket(null)}
      />

      <ContactSellerModal
        isOpen={sellerInfo.open}
        item={sellerInfo.item}
        onChat={() => handleStartChat(sellerInfo.item)}
        onClose={() => setSellerInfo({ open: false, item: null })}
      />

      <DonationFormModal
        isOpen={donationInfo.open}
        wish={donationInfo.wish}
        onConfirm={(qty) => {
          const newPass = {
            type: 'DONATION',
            pin: Math.floor(1000 + Math.random() * 9000).toString(),
            item: `${donationInfo.wish.category} (Qty: ${qty})`,
            node: 'Main Library Collection Hub',
            expiry: '24 Hours'
          };
          setActivePass(newPass);
          setDonationInfo({ open: false, wish: null });
          handleGlobalSuccess("Donation registered!", () => {
            setSuccessInfo({ open: false });
            setView('otp');
          });
        }}
        onClose={() => setDonationInfo({ open: false, wish: null })}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default App;
