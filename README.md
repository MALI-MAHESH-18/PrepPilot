# PrepPilot

PrepPilot is a full-stack career and placement preparation platform for college students.

> **Current Milestone (Milestone 1 — Foundation):** Working React + Vite + Tailwind CSS frontend starter and an Express.js backend with `GET /api/health`. Authentication, MongoDB/Mongoose integration, dashboard features, and AI features will be added in upcoming milestones.

## Tech Stack

- **Frontend:** React, Vite, JavaScript, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database (Planned):** MongoDB with Mongoose
- **Version Control:** Git

## Project Structure

```text
PrepPilot/
├── .gitignore
├── README.md
├── client/                  # React + Vite frontend
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── components/
│       │   └── StatusBadge.jsx
│       └── services/
│           └── healthService.js
└── server/                  # Node.js + Express backend
    ├── .env.example
    ├── package.json
    └── src/
        ├── app.js
        ├── server.js
        └── routes/
            └── health.routes.js
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm
- Git

## Getting Started

Run the backend and frontend in two separate terminals from the project root (`PrepPilot/`).

### 1. Backend Setup (`server/`)

```bash
cd server
npm install
```

Create a local environment file from the example:

```bash
# PowerShell
Copy-Item .env.example .env
```

Start the backend development server:

```bash
npm run dev
```

The API will run at `http://localhost:5000` (check `GET http://localhost:5000/api/health`).

### 2. Frontend Setup (`client/`)

In a second terminal:

```bash
cd client
npm install
```

Optionally create a local environment file if you want to customize the API URL:

```bash
# PowerShell
Copy-Item .env.example .env
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`).

## Available Scripts

### `server/`
- `npm run dev` — Starts the Express server with `nodemon` (auto-restarts on file changes).
- `npm start` — Starts the Express server with `node`.

### `client/`
- `npm run dev` — Starts the Vite dev server with Hot Module Replacement.
- `npm run build` — Creates an optimized production build in `client/dist/`.
- `npm run preview` — Serves the production build locally for testing.
- `npm run lint` — Runs ESLint across frontend source files.

## API Endpoints (Milestone 1)

- `GET /api/health` — Returns `{ status: "ok", service: "PrepPilot API", timestamp: "..." }`.

