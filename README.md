# Real Estate & Property Management Platform

Full-stack web application for buying, selling, renting, verifying, and managing **Land**, **Residential**, and **Commercial** properties — architected for AWS deployment.

## Repository Structure

```text
├── frontend/          # React + Vite + TypeScript web application
├── backend/           # Node.js + Express + TypeScript + Prisma API server
└── docs/              # Architecture, database design, and stage roadmap
```

## Tech Stack

- **Frontend:** React 19, Vite, TypeScript, modern responsive CSS design system
- **Backend:** Node.js, Express, TypeScript, Prisma ORM
- **Database:** SQLite for zero-config local development; PostgreSQL-ready for AWS RDS
- **Deployment Target:** AWS (S3/CloudFront for frontend, EC2/ECS/App Runner + RDS + S3 uploads for backend)

## Getting Started

### Backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
npx prisma generate
npx prisma db push
npm run dev
```

API health check: `http://localhost:5000/api/health`

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Web app: `http://localhost:5173`

## Git & GitHub Setup

Local Git is already initialized on `main`. To connect a GitHub repository:

```powershell
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## 12-Stage Roadmap

1. **Stage 1 – Project Setup** *(Completed)*: Folder structure, Git setup, website layout, complete database schema
2. **Stage 2 – Authentication**: Registration/login, email & mobile verification, JWT auth, RBAC
3. **Stage 3 – User Management**: Profiles, avatar upload, account settings, dashboards
4. **Stage 4 – Property Management**: CRUD, photo & document uploads, availability/status
5. **Stage 5 – Buying & Selling**: Land, residential, commercial listings, offers & negotiations
6. **Stage 6 – Rental Management**: Rental listings, tenant applications, dashboards, agreements
7. **Stage 7 – Search & Discovery**: Filters, location search, comparison, wishlist, map integration
8. **Stage 8 – Verification**: Document verification, survey number details, admin approval, history
9. **Stage 9 – Communication**: Enquiries, messaging, appointments, notifications
10. **Stage 10 – Payments**: Booking payments, rental advances, security deposits, receipts & refunds
11. **Stage 11 – Admin & Reports**: Admin dashboard, user/property management, analytics, Excel/PDF reports
12. **Stage 12 – Testing & Deployment**: Functional/security/API testing, AWS deployment, domain & HTTPS
