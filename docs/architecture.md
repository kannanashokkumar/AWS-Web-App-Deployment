# Architecture & Database Design

## High-Level System Overview

```mermaid
flowchart LR
  User["Browser (React + Vite + TS)"] -->|"HTTPS / REST API"| API["Express + TS Backend"]
  API -->|"Prisma ORM"| DB["SQLite (Dev) / AWS RDS PostgreSQL (Prod)"]
  API -->|"Signed URLs"| Storage["Local uploads/ (Dev) / AWS S3 (Prod)"]
  API -->|"Email / SMS"| Notify["SES / SNS (Stage 2 & 9)"]
  API -->|"Webhooks"| Pay["Payment Gateway (Stage 10)"]
```

## Core Database Entities (`backend/prisma/schema.prisma`)

- **Auth & Users (Stages 2–3):** `User`, `VerificationToken`
- **Properties & Media (Stages 4–7):** `Property`, `PropertyImage`, `PropertyDocument`, `WishlistItem`
- **Buying & Selling (Stage 5):** `Offer`
- **Rentals (Stage 6):** `RentalApplication`, `RentalAgreement`
- **Verification (Stage 8):** `VerificationRecord`
- **Communication (Stage 9):** `Enquiry`, `Message`, `Appointment`, `Notification`
- **Payments (Stage 10):** `Payment`
- **Admin & Audit (Stage 11):** `AuditLog`

## Switching from SQLite (Local) to PostgreSQL (AWS RDS)

1. In `backend/prisma/schema.prisma`, change `provider = "sqlite"` to `provider = "postgresql"`.
2. Set `DATABASE_URL="postgresql://<user>:<password>@<rds-endpoint>:5432/<db>?schema=public"` in `.env`.
3. Run `npx prisma migrate dev` (locally) or `npx prisma migrate deploy` (in production).

## Role-Based Access Control (Stage 2 Plan)

| Role | Capabilities |
| :--- | :--- |
| `USER` | Browse, wishlist, enquire, book visits, make offers, apply for rentals |
| `OWNER` | List & manage own properties, upload photos/docs, review offers & tenant apps |
| `AGENT` | Manage assigned listings, handle enquiries & appointments |
| `VERIFIER` | Review property documents & survey numbers, log verification history |
| `ADMIN` | Full platform access, approve listings, manage users, analytics & Excel/PDF reports |
