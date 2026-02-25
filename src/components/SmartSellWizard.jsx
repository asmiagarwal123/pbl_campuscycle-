import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const SmartSellWizard = ({ isOpen, onClose }) => {
    const [step, setStep] = useState(1);
    const [hasInvoice, setHasInvoice] = useState(null);
    const { setActiveTab } = useAppContext();

    if (!isOpen) return null;

    const handleGatekeeper = (answer) => {
        setHasInvoice(answer);
        setStep(2);
    };

    const handleFinalize = () => {
        if (hasInvoice) {
            setActiveTab('zone-a'); // Cash Flow
        } else {
            setActiveTab('zone-b'); // Coin Flow
        }
        onClose();
        setStep(1);
    };

    return (
        <div className="modal-overlay">
            <div className="apple-card modal-content animate-fade-in">
                <button className="close-btn" onClick={onClose}>×</button>

                {step === 1 && (
                    <div className="wizard-step">
                        <h2 className="sub-title">The Gatekeeper</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                            Do you have the original bill/invoice for this item?
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <button className="btn-apple" onClick={() => handleGatekeeper(true)}>
                                YES (Route to Cash Zone)
                            </button>
                            <button className="btn-apple"
                                style={{ background: '#f5f5f7', color: 'var(--text)' }}
                                onClick={() => handleGatekeeper(false)}>
                                NO (Route to Coin Bazaar)
                            </button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="wizard-step">
                        <h2 className="sub-title">{hasInvoice ? 'Zone A Verification' : 'Zone B Listing'}</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                            {hasInvoice
                                ? 'AI will check OCR date and category match for anti-loophole verification.'
                                : 'Set your coin price. Max cap enforced by system.'}
                        </p>
                        <div className="upload-placeholder" style={{
                            height: '150px',
                            border: '2px dashed #eee',
                            borderRadius: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '20px'
                        }}>
                            📸 Upload Photos & Invoice
                        </div>
                        <button className="btn-apple" style={{ width: '100%' }} onClick={handleFinalize}>
                            List Item
                        </button>
                    </div>
                )}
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
                    position: relative;
                }
                .close-btn {
                    position: absolute;
                    top: 10px;
                    right: 15px;
                    font-size: 24px;
                    background: none;
                    border: none;
                    cursor: pointer;
                }
            `}</style>
        </div>
    );
};

export default SmartSellWizard;
