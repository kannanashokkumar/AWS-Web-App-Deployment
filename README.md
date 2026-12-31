# Student Management System

A beginner-friendly practice project using React, Node.js, Express and MySQL. The backend is designed to connect to Amazon RDS for MySQL.

## Requirements

- Node.js 18 or later
- MySQL locally for development, or an Amazon RDS MySQL instance
- Git (optional)

## 1. Create the database

Run `backend/database.sql` using a MySQL client connected to your MySQL server/RDS instance. This creates the `student_management` database and `students` table.

For Amazon RDS, keep the database private. Configure the RDS security group to allow TCP 3306 **from the EC2 application's security group**, not from the public internet.

## 2. Configure the backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and update the database values:

```bash
cp .env.example .env
```

On Windows, copy `.env.example` to `.env` using File Explorer or:

```powershell
Copy-Item .env.example .env
```

Do not commit `.env` to GitHub. It contains database credentials.

Start the API:

```bash
npm run dev
```

The API runs on `http://localhost:5000`. Check `http://localhost:5000/api/health`.

## 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

If the backend is not on `http://localhost:5000`, create `frontend/.env` with:

```env
VITE_API_URL=http://localhost:5000/api
```

Restart the frontend after changing environment variables.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API and database health |
| GET | `/api/students` | List students |
| POST | `/api/students` | Add student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## AWS deployment notes

- Deploy the backend and built frontend on an EC2 instance, with Nginx serving the frontend and proxying `/api` to Node.js.
- Store the RDS database in private subnets and disable public accessibility.
- Allow SSH (22) only from your own public IP.
- Allow HTTP/HTTPS (80/443) from intended website users.
- Allow MySQL (3306) on the RDS security group only from the EC2 security group.
- Use a strong database password and consider AWS Secrets Manager for production secrets.
- Configure HTTPS before using the site with real users.

This is a learning starter, not a production-ready application. Add authentication, authorization, request validation, rate limiting, secure secret management and HTTPS before production use.