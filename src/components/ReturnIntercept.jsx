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
