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

    const handleSubmit = async (e) => {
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

        try {
            await createItem({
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
        } catch (e2) {
            setError(e2?.message || 'Failed to create item.');
        }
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