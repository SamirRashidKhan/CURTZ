# CUTZ Full-Stack Application

This repository contains the full-stack code for the CUTZ AI Video application. The project has been separated into two distinct folders for clear division of frontend and backend technologies.

## Project Structure

```text
CUTZ-CODE2/
├── frontend/    # Visual UI, React & Vite App
├── backend/     # Node.js, Express & MongoDB API
└── README.md    # This file
```

## Running the Application

To run the full stack locally, you need to start both frontend and backend servers.

### 1. Start the Backend Server

Navigate to the `backend` directory, install dependencies, and start the node service:

```bash
cd backend
npm install
npm run dev
```

The backend API will run on `http://localhost:4000/api` (ensure MongoDB is also running and standard variables are put in `.env`).

### 2. Start the Frontend Server

In a separate terminal, navigate to the `frontend` directory, install its specific UI dependencies, and spin up the Vite dev server:

```bash
cd frontend
npm install
npm run dev
```

The app will typically be accessible on `http://localhost:5173/`. 

Check out the respective folders for more configuration specifics in their own `README.md` files.
mimo v2