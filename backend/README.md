# CUTZ Backend

CUTZ is a Node.js + Express + MongoDB backend for an AI video platform. It provides authentication, project management, mock video generation, and analytics endpoints with a simple structure that is easy to extend.

**Default local API base URL:** `http://localhost:4000/api`

## Tech Stack

- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication
- bcryptjs for password hashing

## What This Backend Does

- Registers and logs in users with JWT
- Protects private routes with Bearer tokens
- Lets users create and manage video projects
- Mocks AI video generation and returns a CDN-style video URL
- Stores per-project analytics such as views and engagement
- Uses centralized error handling and modular folders

## Architecture Overview

The backend follows a simple layered structure:

- **controllers/**: request/response logic
- **routes/**: API endpoints and route grouping
- **models/**: MongoDB schemas and Mongoose models
- **middleware/**: authentication and error handling
- **config/**: database connection setup
- **app.js**: Express app configuration
- **server.js**: server startup entry point

## Folder Structure

```text
backend/
├── .env.example
├── package.json
├── README.md
├── server.js
└── src/
    ├── app.js
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── aiController.js
    │   ├── analyticsController.js
    │   ├── authController.js
    │   ├── projectController.js
    │   └── userController.js
    ├── middleware/
    │   ├── authMiddleware.js
    │   └── errorHandler.js
    ├── models/
    │   ├── Analytics.js
    │   ├── Project.js
    │   └── User.js
    └── routes/
        ├── aiRoutes.js
        ├── analyticsRoutes.js
        ├── authRoutes.js
        └── projectRoutes.js
```

## Setup

### 1) Install dependencies

Windows Command Prompt:

```bat
cd backend
npm install
```

### 2) Create your environment file

Windows Command Prompt:

```bat
copy .env.example .env
```

Then update the values inside `.env`.

## Environment Variables

Example:

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/cutz-backend
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
```

### Variable reference

- `PORT`: Port used by the Express server
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret used to sign authentication tokens
- `JWT_EXPIRES_IN`: JWT lifetime, for example `7d`

## Run Locally

### Development

```bat
cd backend
npm run dev
```

### Production-style start

```bat
cd backend
npm start
```

## Route Prefixes

The app uses these base route prefixes:

- `/api/auth`
- `/api/projects`
- `/api/generate-video`
- `/api/analytics`
- `/api/health`

## Authentication

Protected endpoints require a Bearer token:

```http
Authorization: Bearer <your_jwt_token>
```

JWT payload is signed from the user id and authenticated requests receive `req.user` from middleware.

## API Endpoints

## Health

### GET `/api/health`

Basic status check.

**Example response**

```json
{
  "success": true,
  "message": "API is running"
}
```

## Auth

### POST `/api/auth/register`

Create a new account.

**Request body**

```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "password": "Password123"
}
```

**Example response**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "665f6d31d11b8b9d3d65a101",
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "plan": "free",
      "usage": {
        "creditsUsed": 0,
        "videosCreated": 0,
        "monthlyGenerations": 0,
        "lastResetAt": "2026-03-30T10:00:00.000Z"
      }
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### POST `/api/auth/login`

Log in with email and password.

**Request body**

```json
{
  "email": "alice@example.com",
  "password": "Password123"
}
```

**Example response**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "665f6d31d11b8b9d3d65a101",
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "plan": "free",
      "usage": {
        "creditsUsed": 0,
        "videosCreated": 0,
        "monthlyGenerations": 0,
        "lastResetAt": "2026-03-30T10:00:00.000Z"
      }
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### GET `/api/auth/me`

Get the currently authenticated user.

**Headers**

```http
Authorization: Bearer <token>
```

**Example response**

```json
{
  "success": true,
  "data": {
    "_id": "665f6d31d11b8b9d3d65a101",
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "plan": "free",
    "usage": {
      "creditsUsed": 1,
      "videosCreated": 1,
      "monthlyGenerations": 1,
      "lastResetAt": "2026-03-30T10:00:00.000Z"
    }
  }
}
```

### PATCH `/api/auth/me`

Update the current user profile.

**Request body**

```json
{
  "name": "Alice J"
}
```

**Example response**

```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "_id": "665f6d31d11b8b9d3d65a101",
    "name": "Alice J",
    "email": "alice@example.com",
    "plan": "free"
  }
}
```

## Projects

All project routes are protected.

### GET `/api/projects`

Get all projects for the authenticated user.

**Example response**

```json
{
  "success": true,
  "data": [
    {
      "_id": "665f6e2dd11b8b9d3d65a205",
      "user": "665f6d31d11b8b9d3d65a101",
      "title": "Launch Promo",
      "prompt": "Create a short launch promo for CUTZ",
      "status": "completed",
      "videoUrl": "https://cdn.cutz.ai/videos/665f6e2dd11b8b9d3d65a205.mp4",
      "createdAt": "2026-03-30T10:05:00.000Z",
      "updatedAt": "2026-03-30T10:06:00.000Z"
    }
  ]
}
```

### POST `/api/projects`

Create a new project.

**Request body**

```json
{
  "title": "Launch Promo",
  "prompt": "Create a short launch promo for CUTZ"
}
```

**Example response**

```json
{
  "success": true,
  "message": "Project created successfully",
  "data": {
    "_id": "665f6e2dd11b8b9d3d65a205",
    "user": "665f6d31d11b8b9d3d65a101",
    "title": "Launch Promo",
    "prompt": "Create a short launch promo for CUTZ",
    "status": "draft",
    "videoUrl": null,
    "createdAt": "2026-03-30T10:05:00.000Z",
    "updatedAt": "2026-03-30T10:05:00.000Z"
  }
}
```

### GET `/api/projects/:id`

Get one project by id for the authenticated user.

**Example response**

```json
{
  "success": true,
  "data": {
    "_id": "665f6e2dd11b8b9d3d65a205",
    "user": "665f6d31d11b8b9d3d65a101",
    "title": "Launch Promo",
    "prompt": "Create a short launch promo for CUTZ",
    "status": "draft",
    "videoUrl": null
  }
}
```

### PUT `/api/projects/:id`

Update a project.

**Request body**

```json
{
  "title": "Launch Promo V2",
  "prompt": "Create a sharper 10-second launch promo"
}
```

**Example response**

```json
{
  "success": true,
  "message": "Project updated successfully",
  "data": {
    "_id": "665f6e2dd11b8b9d3d65a205",
    "title": "Launch Promo V2",
    "prompt": "Create a sharper 10-second launch promo",
    "status": "draft",
    "videoUrl": null
  }
}
```

### DELETE `/api/projects/:id`

Delete a project.

**Example response**

```json
{
  "success": true,
  "message": "Project deleted successfully"
}
```

## Generate Video

### POST `/api/generate-video`

Protected endpoint that mocks AI generation. It updates the project status and returns a CDN-style video URL.

**Request body**

```json
{
  "projectId": "665f6e2dd11b8b9d3d65a205"
}
```

**Example response**

```json
{
  "success": true,
  "message": "Mock video generated successfully",
  "data": {
    "_id": "665f6e2dd11b8b9d3d65a205",
    "title": "Launch Promo",
    "prompt": "Create a short launch promo for CUTZ",
    "status": "completed",
    "videoUrl": "https://cdn.cutz.ai/videos/665f6e2dd11b8b9d3d65a205.mp4"
  }
}
```

## Analytics

All analytics routes are protected.

### GET `/api/analytics/:projectId`

Get analytics for a project.

**Example response**

```json
{
  "success": true,
  "data": {
    "project": "665f6e2dd11b8b9d3d65a205",
    "views": 120,
    "engagementRate": 68.5,
    "avgWatchTime": 14.2,
    "lastViewedAt": "2026-03-30T10:30:00.000Z"
  }
}
```

### PATCH `/api/analytics/:projectId`

Update analytics values for a project.

**Request body**

```json
{
  "views": 125,
  "engagementRate": 70.1,
  "avgWatchTime": 15.4,
  "lastViewedAt": "2026-03-30T11:00:00.000Z"
}
```

**Example response**

```json
{
  "success": true,
  "message": "Analytics updated successfully",
  "data": {
    "project": "665f6e2dd11b8b9d3d65a205",
    "views": 125,
    "engagementRate": 70.1,
    "avgWatchTime": 15.4,
    "lastViewedAt": "2026-03-30T11:00:00.000Z"
  }
}
```

## Common Error Response

Most errors follow this shape:

```json
{
  "success": false,
  "message": "Request failed",
  "error": "Invalid credentials"
}
```

## Frontend Integration Guide

Use `http://localhost:4000/api` as the default backend base URL.

### Login example with fetch

```js
const API_BASE = "http://localhost:4000/api";

async function login(email, password) {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || "Login failed");
  }

  localStorage.setItem("token", result.data.token);
  return result.data.user;
}
```

### Authenticated request example

```js
const API_BASE = "http://localhost:4000/api";

async function getProjects() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_BASE}/projects`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    }
  });

  return response.json();
}
```

### Trigger video generation example

```js
async function generateVideo(projectId) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_BASE}/generate-video`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ projectId })
  });

  return response.json();
}
```

## Notes

- The video generation flow is mocked for now and is designed to be replaced by a real AI provider later.
- Project status values are: `draft`, `processing`, and `completed`.
- Generated video URLs follow this format: `https://cdn.cutz.ai/videos/<projectId>.mp4`
- Keep `JWT_SECRET` private and use a strong value in production.
- Make sure MongoDB is running before starting the API.