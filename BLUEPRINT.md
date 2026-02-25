# EcoLoop: Project Blueprint

This blueprint outlines the structural organization and user workflows of the EcoLoop platform.

## 📂 Directory Structure
```text
/src
  /assets      -> Static images and branding assets
  /components  -> Reusable UI blocks (Sidebar, TopNav, Toasts, Modals)
  /context     -> Global state (AppContext) for role and notifications
  /hooks       -> Logic abstractions (useLocalStorage)
  /views       -> Core portal views (Student, NGO, Admin, Shopkeeper)
App.jsx        -> Master Shell Controller & Data Bridge
index.css      -> Core design system tokens
App.css        -> Specialized layout & animation styles
```

## 👥 User Roles & Portals
1.  **Student (Mobile First)**: Accesses Zone A (Flash Return), Zone B (Thrift), and Zone C (Karma). Receives real-time notifications for donations and certs.
2.  **NGO (Desktop Optimized)**: Manages missions, optimizes logistics routes, and issues certificates of excellence.
3.  **Admin (Stationary)**: Monitors system health, runs the AI Inspection station, and manages node physical capacities.
4.  **Shopkeeper (QR Integration)**: Standalone view for local dispatch and pickup verification.

## 🔄 Core Workflows
### The "Intercept & Resale" Workflow
1.  **Intercept**: Student initiates a return -> Node Captures.
2.  **Grade**: Admin scans item -> Grade/Price published.
3.  **Discovery**: Other student swipes in Zone A -> Purchase triggered.
4.  **Handoff**: Student picks up from Node -> QR verification concludes loop.

### The "NGO Logistics" Workflow
1.  **Need**: NGO publishes "Mission" (e.g., 50 Jackets needed).
2.  **Donate**: Students deliver jackets to Node -> Progress bar updates.
3.  **Optimize**: NGO triggers "Optimize Route" -> Items collected via smartest path.
4.  **Reward**: NGO sends "Sustainability Certificate" -> Student's Karma wallet increases.
