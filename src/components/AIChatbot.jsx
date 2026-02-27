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