import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard, FileText, Settings, Users,
    Truck, Package, PlusCircle, Trash2, Download,
    Award, CheckCircle, Navigation, Map as MapIcon,
    ChevronRight, Briefcase, Heart, Filter, X, Loader2, AlertTriangle
} from 'lucide-react';

import '../App.css';

// -------------------------------------------------------------------------
// REUSABLE COMPONENTS
// -------------------------------------------------------------------------

const Loader = () => <Loader2 size={18} className="animate-spin" />;

const SuccessToast = ({ message }) => (
    <div className="toast-container success animate-slide-in">
        <div className="toast-content">
            <CheckCircle size={18} />
            <span>{message}</span>
        </div>
    </div>
);

const ViewWrapper = ({ children }) => (
    <div className="animate-fade-in" style={{ width: '100%' }}>
        {children}
    </div>
);

// -------------------------------------------------------------------------
// MAIN NGO DASHBOARD (v5.1 MASTER)
// -------------------------------------------------------------------------

const NGODashboard = ({ campaigns, setCampaigns, showToast, currentView, setCurrentView }) => {
    // -------------------------------------------------------------------------
    // 1. STATE & DERIVED VALUES
    // -------------------------------------------------------------------------
    const [manageType, setManageType] = useState('goods');
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [optSuccess, setOptSuccess] = useState(false);
    const [isDownloading, setIsDownloading] = useState(null);
    const [fuelSaved, setFuelSaved] = useState(12500);

    // Modals
    const [createModal, setCreateModal] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    const [deleteModal, setDeleteModal] = useState({ open: false, id: null });
    const [isDeleting, setIsDeleting] = useState(false);

    const [certModal, setCertModal] = useState({ open: false, donor: null });
    const [isSendingCert, setIsSendingCert] = useState(false);
    const [sentCerts, setSentCerts] = useState(() => {
        const saved = localStorage.getItem('ngo_sent_certs');
        return saved ? JSON.parse(saved) : {};
    });

    // New Campaign Form
    const [newMission, setNewMission] = useState({ title: '', category: 'Clothing', target: 50, urgency: 'Medium' });

    // Sync certs to localStorage
    useEffect(() => {
        localStorage.setItem('ngo_sent_certs', JSON.stringify(sentCerts));
    }, [sentCerts]);

    const filteredCampaigns = campaigns.filter(c =>
        manageType === 'goods' ? c.type === 'NGO' : c.type === 'VOLUNTEER'
    );

    // -------------------------------------------------------------------------
    // 2. LOGIC HANDLERS (With "Thinking" States)
    // -------------------------------------------------------------------------

    const triggerSync = () => {
        // Master storage event for real-time updates across tabs
        window.dispatchEvent(new Event("storage"));
    };

    // Optimize Route
    const handleOptimize = () => {
        setIsOptimizing(true);
        setOptSuccess(false);
        setTimeout(() => {
            setIsOptimizing(false);
            setOptSuccess(true);
            setFuelSaved(prev => prev + 500);
            showToast("Route Optimized: 3.2km saved.", "success");
        }, 1500);
    };

    // Manage Missions (CRUD)
    const handleCreateSubmit = () => {
        if (!newMission.title) return showToast("Mission title is required.", "error");

        setIsCreating(true);
        setTimeout(() => {
            const camp = {
                id: 'wish_' + Date.now(),
                ngoName: 'Sunshine NGO',
                category: newMission.title,
                target: parseInt(newMission.target),
                current: 0,
                urgency: newMission.urgency,
                type: manageType === 'goods' ? 'NGO' : 'VOLUNTEER',
                address: 'Main Logistics Node'
            };

            setCampaigns(prev => {
                const updated = [...prev, camp];
                // Manual write & dispatch as backup to useLocalStorage
                localStorage.setItem('campus_campaigns', JSON.stringify(updated));
                return updated;
            });

            triggerSync();
            setIsCreating(false);
            setCreateModal(false);
            setNewMission({ title: '', category: 'Clothing', target: 50, urgency: 'Medium' });
            showToast("Mission published to Student Dashboard!", "success");
        }, 1200);
    };

    const handleDelete = () => {
        setIsDeleting(true);
        setTimeout(() => {
            setCampaigns(prev => {
                const updated = prev.filter(c => c.id !== deleteModal.id);
                localStorage.setItem('campus_campaigns', JSON.stringify(updated));
                return updated;
            });
            triggerSync();
            setIsDeleting(false);
            setDeleteModal({ open: false, id: null });
            showToast("Mission deleted successfully.", "success");
        }, 800);
    };

    // Certificate Logic
    const handleSendCert = () => {
        setIsSendingCert(true);
        setTimeout(() => {
            setSentCerts(prev => ({ ...prev, [certModal.donor.id]: true }));

            // Bridge: Notify student system
            const bridge = JSON.parse(localStorage.getItem('student_notifications') || '[]');
            localStorage.setItem('student_notifications', JSON.stringify([
                ...bridge,
                { type: 'CERTIFICATE', student: certModal.donor.name, date: new Date().toISOString() }
            ]));
            triggerSync();

            setIsSendingCert(false);
            setCertModal({ open: false, donor: null });
            showToast(`Certificate sent to ${certModal.donor.name.split(' ')[0]} via College Mail.`, "success");
        }, 2000);
    };

    // -------------------------------------------------------------------------
    // 3. INTERNAL VIEWS
    // -------------------------------------------------------------------------

    const DashboardView = () => (
        <ViewWrapper>
            <h1 className="dash-title">Logistics Command</h1>
            <p className="dash-subtitle">Cross-campus redistribution control unit.</p>

            <div className="metrics-row">
                <div className="metric-box apple-card">
                    <div className="metric-icon" style={{ background: '#f5f3ff', color: '#7c3aed' }}><Package size={24} /></div>
                    <div>
                        <span className="metric-lbl">Batches Pending</span>
                        <span className="metric-val">12</span>
                    </div>
                </div>
                <div className="metric-box apple-card">
                    <div className="metric-icon" style={{ background: '#f0fdf4', color: '#16a34a' }}><Navigation size={24} /></div>
                    <div>
                        <span className="metric-lbl">Total Fuel Saved (L)</span>
                        <span className="metric-val">{fuelSaved.toLocaleString()}</span>
                    </div>
                </div>
                <div className="metric-box apple-card">
                    <div className="metric-icon" style={{ background: '#fffbeb', color: '#d97706' }}><Truck size={24} /></div>
                    <div>
                        <span className="metric-lbl">Active Nodes</span>
                        <span className="metric-val">8 / 10</span>
                    </div>
                </div>
            </div>

            <div className="panel apple-card">
                <div className="panel-header">
                    <div className="flex-center gap-12">
                        <MapIcon className="primary-txt" size={20} />
                        <h3>Cluster Visualization</h3>
                    </div>
                    <button
                        className={`btn-primary ${isOptimizing ? 'btn-loading' : ''}`}
                        onClick={handleOptimize}
                        disabled={isOptimizing}
                    >
                        {isOptimizing ? <><Loader /> Calculating...</> : 'Optimize Route'}
                    </button>
                </div>

                <div className="map-viewport">
                    <div className="map-grid"></div>

                    {/* SVG Polyline Animation */}
                    {(isOptimizing || optSuccess) && (
                        <svg className="map-overlay">
                            <polyline
                                points="80,250 160,120 320,200 480,80"
                                className={`svg-edge ${optSuccess ? 'edge-active' : 'edge-drawing'}`}
                            />
                        </svg>
                    )}

                    <div className="node pulse" style={{ top: '250px', left: '80px' }}>
                        <div className="node-dot"></div>
                        <span className="node-lbl">Hostel B</span>
                    </div>
                    <div className="node" style={{ top: '120px', left: '160px' }}>
                        <div className="node-dot"></div>
                        <span className="node-lbl">Library</span>
                    </div>
                    <div className="node pulse" style={{ top: '200px', left: '320px' }}>
                        <div className="node-dot"></div>
                        <span className="node-lbl">Admin Bloc</span>
                    </div>
                    <div className="node" style={{ top: '80px', left: '480px' }}>
                        <div className="node-dot"></div>
                        <span className="node-lbl">Hostel D</span>
                    </div>
                </div>
            </div>
        </ViewWrapper>
    );

    const NeedsView = () => (
        <ViewWrapper>
            <div className="flex-between m-bottom-32">
                <div>
                    <h1 className="dash-title">Manage Missions</h1>
                    <p className="dash-subtitle">Broadcast real-time needs to students.</p>
                </div>
                <button className="btn-primary" onClick={() => setCreateModal(true)}>
                    <PlusCircle size={18} /> Create Mission
                </button>
            </div>

            <div className="tab-switcher">
                <button className={`tab-btn ${manageType === 'goods' ? 'active' : ''}`} onClick={() => setManageType('goods')}>Goods Transfer</button>
                <button className={`tab-btn ${manageType === 'volunteers' ? 'active' : ''}`} onClick={() => setManageType('volunteers')}>Staffing Needs</button>
            </div>

            <div className="needs-grid">
                {filteredCampaigns.length === 0 ? (
                    <div className="empty-state apple-card">
                        <span>📭</span>
                        <p>No active {manageType} missions.</p>
                    </div>
                ) : (
                    filteredCampaigns.map(camp => (
                        <div key={camp.id} className="campaign-card apple-card">
                            <div className="card-top">
                                <span className={`badge-urgency ${camp.urgency.toLowerCase()}`}>{camp.urgency} Priority</span>
                                <button className="trash-btn" onClick={() => setDeleteModal({ open: true, id: camp.id })}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                            <h3 className="card-lbl">{camp.category}</h3>
                            <p className="card-ngo">Sunshine Foundation • {camp.type === 'NGO' ? 'Units' : 'Volunteers'}</p>

                            <div className="progress-wrap">
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: `${(camp.current / camp.target) * 100}%` }}></div>
                                </div>
                                <div className="progress-details">
                                    <span>{camp.current} / {camp.target} Collected</span>
                                    <span>{Math.round((camp.current / camp.target) * 100)}%</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </ViewWrapper>
    );

    const DonorsView = () => (
        <ViewWrapper>
            <h1 className="dash-title">Donor Command Center</h1>
            <p className="dash-subtitle">Analytics and certification for Top Donors.</p>

            <div className="donor-grid">
                {[
                    { id: 1, name: 'Aaryan Sharma', karma: 1250, rank: 'Elite' },
                    { id: 2, name: 'Nikita Gupta', karma: 980, rank: 'Pioneer' },
                    { id: 3, name: 'Sagar Mehta', karma: 740, rank: 'Supporter' }
                ].map(donor => (
                    <div key={donor.id} className="donor-card apple-card">
                        <div className="donor-initials">{donor.name[0]}</div>
                        <h3 className="donor-name">{donor.name}</h3>
                        <span className="donor-rank">{donor.rank} Member</span>

                        <div className="donor-stats">
                            <div className="d-stat">
                                <span className="d-val">{donor.karma}</span>
                                <span className="d-lbl">Points</span>
                            </div>
                        </div>

                        {sentCerts[donor.id] ? (
                            <button className="btn-secondary" disabled>Sent ✅</button>
                        ) : (
                            <button className="btn-secondary" onClick={() => setCertModal({ open: true, donor })}>
                                Send Certificate
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </ViewWrapper>
    );

    // -------------------------------------------------------------------------
    // 4. MAIN LAYOUT SHELL (The Industry Standard)
    // -------------------------------------------------------------------------

    return (
        <div className="dashboard-container">

            <aside className="sidebar">
                <div className="sidebar-logo">
                    <Heart size={32} fill="currentColor" />
                    <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>EcoLoop</h2>
                </div>

                <nav className="sidebar-nav">
                    <button className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`} onClick={() => setCurrentView('dashboard')}>
                        <LayoutDashboard size={20} /> Statistics
                    </button>
                    <button className={`nav-btn ${currentView === 'audit' ? 'active' : ''}`} onClick={() => setCurrentView('audit')}>
                        <FileText size={20} /> Digital Audit
                    </button>
                    <button className={`nav-btn ${currentView === 'needs' ? 'active' : ''}`} onClick={() => setCurrentView('needs')}>
                        <Settings size={20} /> Manage Missions
                    </button>
                    <button className={`nav-btn ${currentView === 'donors' ? 'active' : ''}`} onClick={() => setCurrentView('donors')}>
                        <Users size={20} /> Donor CRM
                    </button>
                </nav>

                <div style={{ marginTop: 'auto', padding: '16px' }}>
                    <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '16px' }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Current Session</span>
                        <div style={{ fontWeight: 700, color: '#16a34a', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                            <CheckCircle size={14} /> Verified NGO Portal
                        </div>
                    </div>
                </div>
            </aside>

            <main className="main-content">
                {currentView === 'dashboard' && <DashboardView />}
                {currentView === 'needs' && <NeedsView />}
                {currentView === 'donors' && <DonorsView />}
            </main>

            {/* MODAL: CREATE MISSION */}
            {createModal && (
                <div className="overlay">
                    <div className="modal-box animate-slide-up">
                        <X className="close-btn" onClick={() => setCreateModal(false)} />
                        <h2 className="dash-title" style={{ fontSize: '1.6rem' }}>Publish New Mission</h2>
                        <p className="dash-subtitle" style={{ marginBottom: '32px' }}>This will be instantly visible to students.</p>

                        <div className="field">
                            <label className="label">Mission Title</label>
                            <input
                                className="inp"
                                placeholder="e.g. Winter Blanket Drive"
                                value={newMission.title}
                                onChange={(e) => setNewMission({ ...newMission, title: e.target.value })}
                            />
                        </div>
                        <div className="field">
                            <label className="label">Urgency Level</label>
                            <select className="inp" value={newMission.urgency} onChange={(e) => setNewMission({ ...newMission, urgency: e.target.value })}>
                                <option>Medium</option>
                                <option>High</option>
                                <option>Critical</option>
                            </select>
                        </div>
                        <div className="field">
                            <label className="label">Target Units</label>
                            <input
                                className="inp"
                                type="number"
                                value={newMission.target}
                                onChange={(e) => setNewMission({ ...newMission, target: e.target.value })}
                            />
                        </div>

                        <button
                            className={`btn-primary ${isCreating ? 'btn-loading' : ''}`}
                            style={{ width: '100%', padding: '16px' }}
                            disabled={isCreating}
                            onClick={handleCreateSubmit}
                        >
                            {isCreating ? <><Loader /> Publishing...</> : 'Publish to Student Portal'}
                        </button>
                    </div>
                </div>
            )}

            {/* MODAL: DELETE CONFIRMATION */}
            {deleteModal.open && (
                <div className="overlay">
                    <div className="modal-box animate-scale-in" style={{ padding: '32px', textAlign: 'center' }}>
                        <div style={{ color: '#dc2626', marginBottom: '20px' }}><AlertTriangle size={48} style={{ margin: '0 auto' }} /></div>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '12px' }}>Are you absolutely sure?</h2>
                        <p style={{ color: '#64748b', marginBottom: '32px' }}>This mission will be permanently removed from the Student Dashboard.</p>

                        <div className="flex-center gap-12">
                            <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setDeleteModal({ open: false, id: null })}>Cancel</button>
                            <button
                                className="btn-primary"
                                style={{ flex: 1, background: '#dc2626' }}
                                onClick={handleDelete}
                                disabled={isDeleting}
                            >
                                {isDeleting ? <Loader /> : 'Yes, Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL: CERTIFICATE PREVIEW */}
            {certModal.open && (
                <div className="overlay">
                    <div className="modal-box animate-slide-up">
                        <X className="close-btn" onClick={() => setCertModal({ open: false, donor: null })} />
                        <h2 className="dash-title" style={{ fontSize: '1.6rem' }}>Certificate Preview</h2>
                        <p className="dash-subtitle" style={{ marginBottom: '32px' }}>Student email: {certModal.donor.name.split(' ')[0].toLowerCase()}@college.edu</p>

                        <div className="cert-prev">
                            <Award size={48} color="#0071e3" style={{ marginBottom: '20px' }} />
                            <div style={{ textTransform: 'uppercase', fontStyle: 'italic', fontSize: '0.8rem', letterSpacing: '2px', color: '#64748b', marginBottom: '16px' }}>Award for Sustainability</div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '0 0 12px 0' }}>{certModal.donor.name}</h3>
                            <p style={{ fontSize: '0.9rem', color: '#64748b' }}>Outstanding contribution to the campus circular economy through redistributed returns.</p>
                            <div style={{ marginTop: '24px', borderTop: '1px solid #e2e8f0', paddingTop: '16px', fontSize: '0.7rem', color: '#94a3b8' }}>Verified Ecosystem Member • ID: EC-992-TX</div>
                        </div>

                        <button
                            className={`btn-primary ${isSendingCert ? 'btn-loading' : ''}`}
                            style={{ width: '100%', padding: '16px' }}
                            onClick={handleSendCert}
                            disabled={isSendingCert}
                        >
                            {isSendingCert ? <><Loader /> Sending...</> : 'Sign & Send to Student'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NGODashboard;
