# EcoLoop: System Architecture

The EcoLoop architecture is designed for **High Stability** and **Zero-Latency Synergy** between diverse portals.

## 🏗️ 1. The Strict Grid Shell
Wait-free navigation is achieved through a CSS Grid "Master Shell" in `NGODashboard.jsx` and `App.jsx`.
- **Property**: `grid-template-columns: 280px 1fr`
- **Effect**: Locks the sidebar in place. Content area transitions use `absolute` positioning and `fade-in` animations, preventing layout jumps when tab switching or loading dynamic tables.

## 🌉 2. The Storage Bridge (Event-Driven Data Flow)
In the absence of a shared backend server, cross-tab synchronization is handled via a Native Event Bridge.

### NGO Write Logic:
When an NGO publishes or deletes a mission, the system writes to `localStorage` and then triggers a global event:
```javascript
localStorage.setItem('campus_campaigns', JSON.stringify(updated));
window.dispatchEvent(new Event("storage")); // The Bridge Trigger
```

### Student Read Logic:
The `useLocalStorage` hook or `useEffect` in the Student portal listens for this specific event:
```javascript
window.addEventListener('storage', () => {
    // Re-hydration happens instantly across all open browser tabs
    setCampaigns(JSON.parse(localStorage.getItem('campus_campaigns')));
});
```

## 🧠 3. "Thinking" UI Engine
To maintain a professional "Enterprise" feel, the system uses a state machine logic for all button interactions:
- **Idle**: Standard button state.
- **Thinking**: Triggered by user action (e.g., `isOptimizing`). Disables buttons, shows `Loader` icons, and changes text.
- **Success/Draw**: Triggers visual feedback (SVG Route drawing or Success Toast) and updates metrics.
- **Sync**: Automated write-back to the Storage Bridge.

## 📊 4. Component Hierarchy
```mermaid
graph TD
    App[App.jsx - Shell & Bridge] --> Sidebar[Sidebar.jsx - Role Switcher]
    App --> UC[useLocalStorage - Data Persister]
    App --> StudentPortal[StudentDashboard.jsx]
    App --> NGOPortal[NGODashboard.jsx - Strict Grid]
    NGOPortal --> MapModule[SVG Route Optimizer]
    NGOPortal --> MissionModule[Campaign CRUD]
    StudentPortal --> ZoneC[Good Karma Mission List]
    UC -.->|Storage Event Sync| StudentPortal
    UC -.->|Storage Event Sync| NGOPortal
```
