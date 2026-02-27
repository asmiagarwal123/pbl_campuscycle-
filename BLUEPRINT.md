# Project Blueprint: CampusCycle v6.0

## 🎨 Visual Identity Blueprint
- **Default Font**: `Plus Jakarta Sans` (Global CSS Injection).
- **Core Aesthetic**: Premium Startup Hub.
- **Tokens**:
    - `Backgrounds`: Linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)) over high-quality Unsplash photography.
    - `Depth`: `var(--shadow-premium)` and `backdrop-filter: blur(12px)`.
    - `Interactions`: `hover-lift` class for subtle Y-axis translation and scale.

## 🔐 The "Campus Gate" Protocol (SSO) [UPDATED]
1.  **Selection**: User chooses "Student Portal".
2.  **Handshake**: A persistent modal gates entry.
3.  **Validation**: `isValidEmail(email)` logic strictly checks for university-authorized domains.
4.  **Persistence**: Authentication state is stored in `localStorage` to prevent re-login within the session.

## 📦 The Three Circulation Paths

### 1. Flash Return (High Velocity)
- **Constraint**: Price MUST be under ₹5,000.
- **Requirement**: Proof of bill/receipt status via checkbox.
- **Lifecycle**: Items expire and are removed from discovery after 24 hours.

### 2. Bazaar Thrift (Student-to-Student)
- **Currency**: Uses **Wallet Coins** for peer-to-peer trading.
- **Interface**: Discovery via Swipe Deck (Clothing) or Grid (General).
- **Security**: PIN Handshake required to release funds from escrow.

### 3. Karma Donation (NGO-Driven)
- **Path**: Student selects an active NGO Mission.
- **Reward**: Verified Volunteer Hours and Karma Coins.
- **Closing**: NGO marks "Received" via the Logistics Hub terminal.

## 🧠 State Engine Blueprint
- **`AppContext`**: High-availability context providing `items`, `user`, `missions`, `orders`, and `requests`.
- **`useLocalStorage`**: Custom hook for resilient cross-tab data persistence.
- **`PIN Engine`**: Automated 4-digit PIN generation for every transaction batch.
