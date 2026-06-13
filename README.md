# LifeLink Network

AI-powered healthcare emergency platform connecting blood donors, organ donors, recipients, and hospitals.

## Tech Stack

- React + Vite (JavaScript + JSX only)
- Tailwind CSS v4
- Framer Motion
- React Router DOM
- Lucide React Icons
- ShadCN-style UI components

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Pages

| Route | Page |
|-------|------|
| `/` | Landing Page |
| `/emergency` | Emergency Request Center |
| `/map` | Nearby Donors Map |
| `/dashboard` | Donor Dashboard |
| `/profile` | Fullscreen User Profile |
| `/hospital` | Hospital Portal |
| `/ai-match` | AI Match Dashboard |

## Project Structure

```
src/
├── components/     # Navbar, Footer, UI, shared
├── pages/          # Landing, Emergency, Hospital, AI Match
├── dashboard/      # Donor Dashboard
├── profile/        # User Profile
├── map/            # Nearby Donors Map
├── data/           # Mock data & badges
├── hooks/          # Theme provider
├── utils/          # cn() utility
├── layouts/        # Main layout
└── assets/
```

## Build

```bash
npm run build
npm run preview
```
