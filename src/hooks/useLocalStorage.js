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
