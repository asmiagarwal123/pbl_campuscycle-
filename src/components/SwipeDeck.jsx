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
