# Unified Civic Services KIOSK – Frontend Demo

**SUVIDHA Hackathon 2026** – Touch interface for customer interaction in civic utility offices. Single, integrated self-service KIOSK for **Electricity Utility**, **Gas Distribution**, and **Municipal Corporations** (Water, Waste Management, Grievances).

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build:** Vite 5
- **UI:** Material-UI (MUI) + Tailwind CSS
- **State:** React Context API (Auth, Language, Kiosk)
- **i18n:** react-i18next (English, Hindi)
- **Routing:** React Router v6
- **Accessibility:** ARIA labels, skip link, focus management, touch targets ≥ 48px

## Features (Demo)

- **Touch-optimized KIOSK UI:** Large tap targets (≥48px), clear hierarchy, suited for civic utility office kiosks
- **Three service pillars:** Electricity · Gas · Municipal (Water, Sanitation/Waste, Grievances)
- **Quick actions (home):** Track status, Upload documents, Citizen login
- **Bill payment:** Consumer ID, amount, success + receipt generation/print
- **Service requests:** New connection (address, submission), meter reading placeholder
- **Complaints:** Grievance registration with category, description, reference number
- **Document uploads:** Per-service upload (PDF, JPG, PNG), max files/size, confirmation
- **Status tracking:** Reference/complaint number lookup with step-wise status (Submitted → In progress → Under review → Resolved)
- **Emergency & alerts:** Outages, weather, construction notices
- **Receipt generation:** Print receipt/summary; print-friendly layout
- **Admin dashboard:** Kiosk activity, sessions/transactions today, reports/services placeholders
- **Secure citizen auth (demo):** Consumer ID + OTP placeholder; Admin login
- **Multilingual:** English / Hindi (i18next)
- **Accessibility:** ARIA, skip link, focus management, responsive layout

## Compliance Notes (for integration)

- UI is designed for **accessibility** (WCAG-oriented): focus visible, skip link, ARIA where needed.
- **DPDP / data:** Frontend does not store personal data persistently; backend must handle consent, retention, and encryption per Government of India norms.
- **Payments:** No real payment gateway; integrate a compliant gateway and follow RBI/PCI guidelines in production.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  context/       # Auth, Language, Kiosk state
  components/    # KioskLayout, ServiceCard
  pages/         # Home, Services, Bill, Grievance, Connection, Emergency, Status, Documents, Auth, Admin, Print
  i18n/          # i18next + en/hi locales
  theme.ts       # MUI theme
  App.tsx        # Routes
  main.tsx       # Entry
```

## Expected backend (for full solution)

- REST/API for bills, connections, grievances, alerts
- Secure auth (OTP, session)
- Payment gateway integration
- Admin APIs for monitoring and service management
