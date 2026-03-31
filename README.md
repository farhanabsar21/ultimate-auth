# Ultimate Auth

A production-ready authentication and authorization system for MERN applications, built with TypeScript.

Includes JWT authentication, session management, RBAC, email verification, password reset, admin controls, and a full React demo frontend.

---

## 🚀 Features

### 🔐 Authentication

- Email/password login
- JWT access + refresh token flow
- Session-based refresh token management
- Automatic token refresh (frontend)

### 📧 Email Flows

- Email verification
- Resend verification
- Forgot password
- Reset password

### 🧠 Authorization

- Role-Based Access Control (RBAC)
- Permission-based authorization
- Admin-only routes and actions

### 🧑‍💼 Admin System

- List users
- View user details
- Deactivate users
- Session management

### 🖥 Frontend

- React + TypeScript + Vite
- Zustand auth store
- Axios interceptor (auto refresh)
- Protected routes
- Role-based guards

### 🛡 Security

- Rate limiting
- Secure cookies (httpOnly)
- Token rotation
- Audit logging

### 🐳 DevOps

- pnpm monorepo
- Docker + docker-compose
- MongoDB container
- MailHog/Mailpit email testing

---

## 🧱 Tech Stack

### Backend

- Node.js
- Express
- TypeScript
- MongoDB + Mongoose
- JWT
- Nodemailer

### Frontend

- React
- TypeScript
- Vite
- Axios
- Zustand
- React Router

---

## 📁 Project Structure

```
apps/
  api/         # Express backend
  web-demo/    # React frontend

docker/        # Dockerfiles
docs/          # Documentation & screenshots
```

---

## ⚡ Quick Start (Docker)

```bash
git clone <your-repo>
cd ultimate-auth

docker compose up --build
```

---

### Access services

- Frontend → http://localhost:5173
- API → http://localhost:5001
- Mail UI → http://localhost:8025
- MongoDB → mongodb://localhost:27017

---

## 🌱 Seed Data

After starting Docker:

```bash
docker compose exec api pnpm run seed:roles
docker compose exec api pnpm run seed:admin
```

---

### Default Admin

```
Email: admin@example.com
Password: AdminPass123!
```

---

## 🧪 Main Flows

### Authentication Flow

1. Register
2. Verify email
3. Login
4. Access protected routes
5. Refresh token automatically

### Password Reset

1. Request reset
2. Receive email
3. Reset password

### Session Management

- View active sessions
- Revoke specific session
- Revoke all other sessions

### Admin Flow

- List users
- Deactivate users
- Role-based access

---

## 📸 Screenshots

_Add screenshots here_

Suggested:

- login page
- register page
- dashboard
- sessions page
- admin users page
- email verification (Mail UI)

---

## 📡 API Overview

### Auth

- POST `/api/v1/auth/register`
- POST `/api/v1/auth/login`
- POST `/api/v1/auth/logout`
- POST `/api/v1/auth/refresh`
- GET `/api/v1/auth/me`

### Password

- POST `/api/v1/auth/forgot-password`
- POST `/api/v1/auth/reset-password`

### Email

- POST `/api/v1/auth/verify-email`
- POST `/api/v1/auth/resend-verification`

### Sessions

- GET `/api/v1/sessions`
- DELETE `/api/v1/sessions/:sessionId`
- DELETE `/api/v1/sessions/others`

### Users (Admin)

- GET `/api/v1/users`
- GET `/api/v1/users/:userId`
- PATCH `/api/v1/users/:userId`
- DELETE `/api/v1/users/:userId`

---

## ⚙️ Environment Variables

### API

```
MONGO_URI=
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
SMTP_HOST=
SMTP_PORT=
EMAIL_FROM=
```

### Web

```
VITE_API_BASE_URL=/api/v1
```

---

## 🧠 Architecture Highlights

- Stateless access tokens + stateful refresh sessions
- Token rotation for security
- Cookie-based refresh authentication
- RBAC + permission layering
- Modular service-based backend structure
- Frontend auth state centralized with Zustand

---

## 🛣 Roadmap

- Role assignment UI
- UI improvements (Tailwind)
- Swagger / OpenAPI docs
- Automated tests
- CI/CD pipeline
- Production deployment

---

## 📄 License

MIT
