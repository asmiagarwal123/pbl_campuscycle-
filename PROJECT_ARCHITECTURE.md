# Project Architecture: CampusCycle v6.0

## 🏗️ Architectural Layers

### 1. Global State Hub (`src/context/AppContext.jsx`)
The core operational logic. It manages:
- **Session Auth**: Role persistence and role-based routing.
- **Inventory Engine**: CRUD operations for the marketplace.
- **Order Escrow**: Managing pending transactions and PIN generation.
- **Karma Logic**: Calculating rewards and volunteer hours.

### 2. Presentation Layer (`src/views/`)
Three distinct portals gated by shared authentication:
- **`StudentDashboard.jsx`**: Feature-rich hub with Swiper, AI Chatbot, and ISO Board.
- **`NGODashboard.jsx`**: Logistics-focused view for mission management.
- **`AdminDashboard.jsx`**: High-level analytics and vetting interface.

### 3. Smart Components (`src/components/`)
Modular pieces that power the interaction:
- **`Sidebar` & `TopNav`**: Navigation system with Role Context.
- **`SmartSellWizard`**: The multi-pathed entry point for campus circulation.
- **`AIChatbot`**: Intelligent natural language discovery (Fake RAG implementation).
- **`ImpactMap`**: Visualizing the distribution of goods across campus nodes.

## 🔐 Security & Reliability
- **Verification Nodes**: Physical handovers are verified via 4-digit PIN handshakes.
- **Data Persistence**: `useLocalStorage` ensures zero data loss on page refreshes or tab closures.
- **Gated Access**: Email domain validation ensures university-only integrity.

## 🎨 Design System
- **Font**: Plus Jakarta Sans.
- **Design Language**: Silicon Valley Premium.
- **Principles**: Mobile-responsive, accessibility-ready, and high-contrast readability.
