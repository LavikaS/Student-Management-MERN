# Student Management System — MERN (MongoDB, Express, React, Node)

```
student-management-fullstack/
├── backend/      Express + Mongoose REST API (port 5000)
└── frontend/     React + Vite UI (port 5173)
```

## Prerequisites
- Node.js 18+
- MongoDB running locally (`mongodb://127.0.0.1:27017`) **or** a free MongoDB Atlas cluster

## Setup
```bash
# 1. Install dependencies
npm run install:all

# 2. Configure backend (edit MONGO_URI if using Atlas)
#    backend/.env is already created from .env.example

# 3. Run in two terminals
npm run dev:backend     # http://localhost:5000
npm run dev:frontend    # http://localhost:5173
```

## API
Base URL: `http://localhost:5000/api`

| Method | Endpoint              | Description                          |
|--------|-----------------------|--------------------------------------|
| GET    | `/health`             | Health check                         |
| GET    | `/students`           | List students (`?search=term`)       |
| GET    | `/students/:id`       | Get one student                      |
| POST   | `/students`           | Create `{ name, email, course }`     |
| PUT    | `/students/:id`       | Update `{ name, email, course }`     |
| DELETE | `/students/:id`       | Delete student                       |

Errors: `400` validation, `404` not found, `409` duplicate email, `500` server error.

### Quick test
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Lavika","email":"lavika@example.com","course":"CSE (AI & ML)"}'
```

## Notes
- Dev: Vite proxies `/api` → `localhost:5000`, so no CORS setup is needed.
- Production: set `VITE_API_URL` in `frontend/.env` and `CLIENT_ORIGIN` in `backend/.env`.
- Data now lives in MongoDB instead of localStorage.
