# Student Management System

A complete full-stack Student Management System using React, Vite, Tailwind CSS, React Router, Axios, Node.js, Express, JWT authentication, and JSON files for storage. No database is required.

## Features

- Admin login/logout with JWT protected routes
- Dashboard with student, teacher, attendance, and fee summaries
- Student add, edit, delete, details, search, filter, and pagination
- Teacher profiles with subject assignments
- Daily attendance marking, filtering, and report export
- Fee payment records, paid/pending status, receipt PDF, and report PDF
- Responsive sidebar admin UI
- Dark mode
- Toast notifications
- JSON file storage using the Node.js `fs` module
- MVC-style Express backend with routes, controllers, middleware, validation, and error handling

## Project Structure

```txt
student-management-system/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── utils/
│   └── package.json
└── backend/
    ├── controllers/
    ├── routes/
    ├── middleware/
    ├── utils/
    ├── data/
    │   ├── students.json
    │   ├── teachers.json
    │   ├── attendance.json
    │   ├── fees.json
    │   └── users.json
    ├── server.js
    └── package.json
```

## Default Login

```txt
Email: admin@example.com
Password: admin123
```

Change `JWT_SECRET` and the default user before production deployment.

## Backend Setup

```bash
cd backend
copy .env.example .env
npm install
npm run dev
```

The backend runs at `http://localhost:5000`.

## Frontend Setup

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

## API Routes

All routes except login require:

```txt
Authorization: Bearer <token>
```

```txt
POST   /api/auth/login
GET    /api/auth/me
GET    /api/dashboard

GET    /api/students
POST   /api/students
GET    /api/students/:id
PUT    /api/students/:id
DELETE /api/students/:id

GET    /api/teachers
POST   /api/teachers
PUT    /api/teachers/:id
DELETE /api/teachers/:id

GET    /api/attendance
POST   /api/attendance
DELETE /api/attendance/:id

GET    /api/fees
POST   /api/fees
PUT    /api/fees/:id
DELETE /api/fees/:id
```

## JSON Storage

The backend reads and writes all records from `backend/data/*.json` using synchronous `fs` helpers for a simple file-backed implementation. This is suitable for demos, local projects, and small admin tools. For high traffic or concurrent writes, replace the file store with a database.

## Deployment

### Backend on Render

1. Push the project to GitHub.
2. Create a new Render Web Service.
3. Set the root directory to `backend`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN=1d`
   - `CLIENT_URL=https://your-vercel-domain.vercel.app`

### Frontend on Vercel

1. Create a new Vercel project from the same GitHub repo.
2. Set the root directory to `frontend`.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variable:
   - `VITE_API_URL=https://your-render-service.onrender.com/api`

## Notes

- PDF export is handled in the browser with `jspdf` and `jspdf-autotable`.
- The backend automatically creates missing JSON files on startup.
- `users.json` stores the seeded admin account. Use a strong password and secret in real deployments.
