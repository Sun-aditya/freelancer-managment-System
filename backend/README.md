# Backend (Express + MySQL)

## Setup

1. Copy `.env.example` to `.env`
2. Fill DB credentials for your MySQL instance
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start dev server:
   ```bash
   npm run dev
   ```

The API runs on `http://localhost:5000` by default.

## Main Endpoints

- `GET /api/health`
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET/POST /api/clients`
- `GET/POST /api/freelancers`
- `GET/POST /api/projects`
- `PATCH /api/projects/:id/assign` (calls `AssignProject`)
- `PATCH /api/projects/:id/complete` (calls `CompleteProjectAndRecordPayment`)
- `GET/POST /api/proposals`
- `PATCH /api/proposals/:id/status`
- `GET/POST /api/payments`
- `GET/POST /api/reviews`
- `GET /api/dashboard/stats`
- `GET /api/dashboard/active-projects`
