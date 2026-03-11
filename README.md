# Freelance Management System

A full-stack web application for managing freelancers, clients, projects, proposals, payments, and reviews — all from a single dashboard.

## Tech Stack

**Frontend**
- React 19 + React Router v7
- Axios
- Vite

**Backend**
- Node.js + Express
- MySQL (mysql2)
- dotenv, cors, morgan

## Project Structure

```
├── backend/          # Express REST API
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/       # Database connection
│       ├── middleware/   # Error handling
│       └── routes/       # API route handlers
└── frontend/         # React SPA
    └── src/
        ├── api/          # Axios client
        ├── components/   # Shared UI (Navbar)
        └── pages/        # Page components
```

## Getting Started

### Prerequisites

- Node.js v18+
- MySQL database

### Backend Setup

```bash
cd backend
npm install
```

Copy the example environment file and fill in your values:

```bash
cp .env.example .env
```

```bash
npm run dev      # development (nodemon)
npm start        # production
```

The API will be available at `http://localhost:5000`.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| * | `/api/auth` | Authentication |
| * | `/api/clients` | Client management |
| * | `/api/freelancers` | Freelancer management |
| * | `/api/projects` | Project management |
| * | `/api/proposals` | Proposal management |
| * | `/api/payments` | Payment tracking |
| * | `/api/reviews` | Reviews |
| * | `/api/dashboard` | Dashboard statistics |

## Pages

| Route | Page |
|-------|------|
| `/` | Dashboard |
| `/projects` | Projects |
| `/proposals` | Proposals |
| `/payments` | Payments |
| `/freelancers` | Freelancers |
| `/clients` | Clients |

## Environment Variables

See [`backend/.env.example`](backend/.env.example) for all required environment variables.
