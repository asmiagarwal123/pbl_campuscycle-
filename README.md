# CampusCycle v6.0 🎓♻️

**The Hyper-Local Circular Economy Engine for SIT Hyderabad**

CampusCycle v6.0 is a premium, enterprise-grade redistribution platform designed to facilitate a sustainable circular economy within the **Symbiosis Institute of Technology (SIT), Hyderabad**. It bridges the gap between students, NGOs, and administrators, providing a polished, high-velocity marketplace for pre-loved goods.

---

## ✨ Silicon Valley Aesthetic
The platform is designed with a **Silicon Valley "Funded Startup"** philosophy:
- **Typography**: Powered by `Plus Jakarta Sans` for a modern, high-end feel.
- **Glassmorphism**: Elegant translucent UI elements with refined depth.
- **Micro-Animations**: Smooth scale transitions and hover effects.
- **Visual Storytelling**: Contextually relevant, high-resolution imagery for all landing portals.

## 🚀 Key Innovations

### 🛡️ Secure Student Handshake (SSO)
Strict university gating using verified email domains (`.edu`, `.edu.in`, `sit`). No outside access, ensuring a trusted campus community.

### ⚡ Flash Return System
A high-velocity liquidation channel for items under ₹5,000. Recoup value instantly with a 24-hour expiration cycle and admin vetting.

### 🤝 NGO Mission Hub
A collaborative platform where NGOs post "Missions" (e.g., "Winter Drive"). Students donate items to earn **Karma Coins** and verified **Volunteer Hours**.

### ✨ Campus AI Assistant
A global assistant that intelligently parses the campus inventory to find exactly what you need through natural language.

---

## 🛠️ Technology Stack

- **Frontend Core**: `React.js` + `Vite`
- **Logic Engine**: `React Context API` + `Custom Hooks`
- **Persistence**: Hybrid `LocalStorage` sync for cross-tab persistence.
- **Styling**: Vanilla CSS with premium design tokens and `Plus Jakarta Sans`.
- **Logistics**: Secure 4-digit PIN verification system for all physical exchanges.

## 🏁 Development Setup

1. **Install Environment**:
   ```bash
   npm install
   ```
2. **Start MongoDB (required)**:

   - **Option A (Docker, recommended)**:

     ```bash
     npm run db:up
     ```

     Then open the DB in your browser (Mongo Express UI):
     - `http://localhost:8081`

   - **Option B (MongoDB Atlas / local install)**:
     - Copy env file:

       ```bash
       cp .env.example .env
       ```

     - Edit `.env` and set `MONGODB_URI` to your database connection string.

3. **Launch Web + API**:
   ```bash
   npm run dev
   ```
4. **Select Portal**: Enter via the Student, NGO, or Admin portals on the landing page.

---

## 🔌 API Notes (MongoDB-backed)
- **API base**: proxied under `/api` during dev
- **Auth**: JWT stored in localStorage (`cc_token`)
- **Collections**: users, items, missions, orders, requests
- **Seeding**: if DB is empty, the API auto-seeds the same demo inventory/missions used previously

## 🗄️ Viewing DB in Browser
- If you started via Docker (`npm run db:up`), open:
  - `http://localhost:8081` (Mongo Express)
- Database name: `campuscycle`

---

## 🛡️ License
Proprietary for the CampusCycle Ecosystem. Developed for the future of sustainable campus living.
