# 💪 Workout Tracker API

A secure RESTful API backend for logging workouts, tracking custom exercises, and compiling progress analytics. Built with **Node.js**, **Express**, and **MongoDB**.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB running locally

### Installation

```bash
git clone https://github.com/git-o3/workout-tracker-api.git
cd workout-tracker-api
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/workout-tracker
JWT_SECRET=your_jwt_secret_here
```

### Seed Exercises

```bash
node seeds/exerciseSeed.js
```

Seeds the database with global exercises across strength, cardio, and flexibility categories.

### Start the Server

```bash
npm start
```

Server runs at `http://localhost:3000`

### API Documentation

Interactive Swagger UI available at:
```
http://localhost:3000/api/v1/docs
```

---

## 🔐 Authentication

All protected routes require a Bearer token in the `Authorization` header:

```
Authorization: Bearer <token>
```

Tokens are returned on login/register and expire in **7 days**.

---

## 📡 API Endpoints

Base URL: `/api/v1`

---

### 🏥 Health Check

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/health` | None | Check if server is running |

---

### 👤 Auth

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | None | Register a new user |
| POST | `/auth/login` | None | Login and get token |

#### Register
```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "Chief",
  "email": "chief@example.com",
  "password": "SuperSecurePassword123"
}
```

#### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "chief@example.com",
  "password": "SuperSecurePassword123"
}
```

---

### 🏋️ Exercises

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/exercises` | Required | Get all global + your custom exercises |
| POST | `/exercises` | Required | Create a custom exercise |
| PUT | `/exercises/:id` | Required | Update your custom exercise |
| DELETE | `/exercises/:id` | Required | Delete your custom exercise |

#### Get Exercises
```http
GET /api/v1/exercises
Authorization: Bearer <token>
```

Returns all global exercises combined with the authenticated user's custom exercises.

#### Create Custom Exercise
```http
POST /api/v1/exercises
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Incline Dumbbell Fly",
  "description": "Targeting upper chest isolation",
  "category": "strength",
  "muscleGroup": "chest"
}
```

> Categories: `strength`, `cardio`, `flexibility`

#### Update Custom Exercise
```http
PUT /api/v1/exercises/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Incline Dumbbell Fly Updated",
  "description": "Updated description"
}
```

> Only the owner of the exercise can update it. Global seeded exercises cannot be modified.

---

### 📋 Workouts

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/workouts` | Required | Get all active workout plans |
| POST | `/workouts` | Required | Create a new workout plan |
| PUT | `/workouts/:id` | Required | Update a workout plan |
| DELETE | `/workouts/:id` | Required | Delete a workout plan |
| GET | `/workouts/reports` | Required | Get progress analytics report |

#### Create Workout Plan
```http
POST /api/v1/workouts
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Leg Day",
  "scheduledAt": "2026-05-22T08:00:00.000Z",
  "comments": "Focus on form",
  "exercises": [
    {
      "exerciseId": "<exercise_id>",
      "sets": 4,
      "reps": 8,
      "weight": 135,
      "weightUnit": "lbs"
    }
  ]
}
```

> Weight units: `lbs` or `kg`. Status defaults to `In Progress`.

#### Get Progress Report
```http
GET /api/v1/workouts/reports
Authorization: Bearer <token>
```

Returns analytics summary and full history of completed workouts:

```json
{
  "summary": {
    "totalCompletedWorkouts": 5,
    "totalExercisesLogged": 18
  },
  "history": [...]
}
```

---

## 🏗️ Project Structure

```
workout-tracker-api/
├── src/
│   ├── config/
│   │   ├── db.js               # MongoDB connection
│   │   └── swagger.js          # Swagger config
│   ├── controllers/            # Route handlers
│   ├── middleware/
│   │   ├── asyncHandler.js     # Async error wrapper
│   │   ├── authMiddleware.js   # JWT protect middleware
│   │   ├── errorHandler.js     # Global error handler
│   │   ├── morganMiddleware.js # HTTP request logger
│   │   └── rateLimiter.js      # Rate limiting
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # Express routers
│   ├── services/               # Business logic
│   ├── utils/
│   │   └── logger.js           # Winston logger
│   └── app.js                  # Express app setup
├── seeds/
│   └── exerciseSeed.js         # Global exercise seeder
├── docs/
│   └── swagger.yaml            # API documentation
└── server.js                   # Entry point
```

---

## ⚙️ Key Features

- **JWT Authentication** — secure token-based auth with 7-day expiry
- **Custom Exercises** — users create and manage their own exercises alongside global ones
- **Workout Planning** — schedule workouts with exercises, sets, reps, and weight tracking
- **Progress Analytics** — reports summarizing completed workouts and exercises logged
- **Ownership Checks** — users can only modify their own data
- **Swagger UI** — interactive API documentation at `/api/v1/docs`
- **Rate Limiting** — protects all routes from abuse
- **Global Error Handling** — structured error responses with logging
- **HTTP Request Logging** — Morgan middleware for request tracking

---

## 🛠️ Tech Stack

- **Runtime:** Node.js (ESM)
- **Framework:** Express
- **Database:** MongoDB + Mongoose
- **Auth:** JSON Web Tokens (jsonwebtoken)
- **Password Hashing:** bcryptjs
- **Documentation:** Swagger UI + swagger-jsdoc
- **Logging:** Winston + Morgan
- **Rate Limiting:** express-rate-limit
- **Dev Tools:** Nodemon, dotenv

Project URL: https://roadmap.sh/projects/fitness-workout-tracker