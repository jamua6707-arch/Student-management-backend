# Student Management Backend

Backend REST API for a Student Management System built with Node.js, Express and MongoDB.

## Features
- Admin/staff login with JWT authentication
- Role-based permissions
- Create, read, update and delete student records
- Search, filter and pagination
- Request validation with Zod
- Password hashing with bcrypt
- Helmet security headers, CORS and rate limiting
- Centralized error handling

## Requirements
- Node.js 20 or newer
- MongoDB local installation or MongoDB Atlas

## Setup (Windows PowerShell)

```powershell
# 1. Open this project folder
cd student-management-backend

# 2. Install packages
npm install

# 3. Create your environment file
Copy-Item .env.example .env

# 4. Open .env and set MONGODB_URI and a private JWT_SECRET
code .env

# 5. Create the first admin account
npm run seed:admin

# 6. Start the development server
npm run dev
```

Keep `.env` private. Never upload it to GitHub. Use a long random JWT secret and a unique admin password.

## Base URL
`http://localhost:5000/api`

## Endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | API health |
| POST | `/auth/login` | Public | Login |
| GET | `/auth/me` | Logged in | Current account |
| GET | `/students` | Logged in | List/search students |
| GET | `/students/:id` | Logged in | Get one student |
| POST | `/students` | Admin/Staff | Add student |
| PATCH | `/students/:id` | Admin/Staff | Update student |
| DELETE | `/students/:id` | Admin only | Delete student |

## Login example

POST `/api/auth/login`

```json
{
  "email": "admin@example.com",
  "password": "your-admin-password"
}
```

Copy the returned token. For protected routes, send this HTTP header:

`Authorization: Bearer YOUR_TOKEN`

## Create student example

POST `/api/students`

```json
{
  "studentId": "HU-2026-001",
  "firstName": "Amina",
  "lastName": "Ali",
  "email": "amina@example.com",
  "phone": "+252610000000",
  "department": "Software Engineering",
  "year": 2,
  "status": "active"
}
```

## Search and pagination

- `/api/students?page=1&limit=10`
- `/api/students?search=amina`
- `/api/students?department=Software%20Engineering`
- `/api/students?status=active`

## GitHub

```powershell
git init
git add .
git commit -m "Build student management backend"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/student-management-backend.git
git push -u origin main
```

Do not commit `.env` or `node_modules`.
