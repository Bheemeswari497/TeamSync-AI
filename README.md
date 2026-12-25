# TeamSync AI

**TeamSync AI** is an AI-powered student collaboration and project team-building platform that helps students discover projects and find suitable teammates based on technical skills, experience, interests, and availability.

---

## Problem Statement

Students working on hackathons, capstone courses, and independent software projects often struggle to form balanced, reliable teams. Common challenges include:
- Difficulty discovering peers with complementary technical skills (e.g., frontend, backend, UI/UX, ML).
- Mismatched schedules and unclear weekly availability.
- Lack of a centralized platform to browse active student-led projects and evaluate team skill gaps.

## Proposed Solution

TeamSync AI provides a unified platform where students create structured skill and availability profiles, publish or discover project ideas, and receive intelligent teammate and role recommendations powered by the **Google Gemini API**.

---

## Core Features

1. **AI Teammate Matching** — Recommends compatible teammates based on technical skills, experience level, interests, and availability.
2. **Project Discovery Hub** — Allows students to browse, search, and filter active projects by domain, tech stack, and open roles.
3. **Skill & Availability Profiles** — Structured student profiles capturing languages, frameworks, past projects, and weekly hours.
4. **Team Workspace & Coordination** — Shared team spaces for role assignment, milestone tracking, and collaboration.
5. **Smart Role & Skill-Gap Recommendations** — Analyzes a project's current roster and suggests missing roles or skills needed for success.

### Implementation Status

#### Implemented (Week 1 Foundation)
- Professional monorepo folder structure (`frontend/`, `backend/`, `docs/`).
- React.js + Vite + Tailwind CSS frontend with responsive layout, navigation bar, and TeamSync AI landing page.
- Node.js + Express.js backend server with CORS configuration, `GET /api/health` endpoint, 404 handler, and global error handling.
- Environment variable templates (`.env.example`) and Node.js `.gitignore`.

#### Planned (Weeks 2–11)
- PostgreSQL / Supabase database schema and migrations.
- JWT-based user authentication (register, login, protected routes).
- Student profile & project CRUD APIs.
- Google Gemini API integration for teammate matching and skill-gap analysis.
- Interactive dashboard, project discovery filters, and team workspace UI.
- Deployment to Vercel (frontend) and Render (backend).

---

## AI Integration (Google Gemini API)

TeamSync AI will use the **Google Gemini API** to:
- **Semantic Skill Matching:** Compare student profiles against project requirements beyond exact keyword matches.
- **Compatibility Scoring & Explanations:** Generate human-readable reasons why two students or a student and a project are a strong fit.
- **Skill-Gap Analysis:** Inspect a team's combined skill set and recommend the next best role to recruit.

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js, Vite, Tailwind CSS |
| **Backend** | Node.js, Express.js |
| **Database** | PostgreSQL / Supabase |
| **Authentication** | JSON Web Tokens (JWT) |
| **AI Integration** | Google Gemini API |
| **Deployment** | Vercel (Frontend), Render (Backend) |
| **Version Control** | Git & GitHub |

---

## System Architecture

```text
+-------------------+       HTTPS / REST       +----------------------+
|   React + Vite    | <----------------------> |  Node.js + Express   |
|  (Tailwind CSS)   |                          |     REST API         |
+-------------------+                          +----------+-----------+
                                                          |
                                     +--------------------+--------------------+
                                     |                                         |
                                     v                                         v
                          +---------------------+                   +---------------------+
                          | PostgreSQL/Supabase |                   |  Google Gemini API  |
                          | (Users, Projects)   |                   | (Matching & AI)     |
                          +---------------------+                   +---------------------+
```

---

## Folder Structure

```text
TeamSync-AI/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── utils/
│   ├── index.html
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
├── docs/
├── .gitignore
└── README.md
```

---

## Installation Instructions

### Prerequisites
- Node.js (v18+ recommended)
- npm (v9+ recommended)

### 1. Clone the Repository
```bash
git clone https://github.com/Bheemeswari497/TeamSync-AI.git
cd TeamSync-AI
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
The backend server will start on `http://localhost:5000` and expose `GET /api/health`.

### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
The frontend development server will start on `http://localhost:5173`.

---

## Environment Variables

### Frontend (`frontend/.env`)
| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Base URL for the backend API | `http://localhost:5000/api` |

### Backend (`backend/.env`)
| Variable | Description | Example |
| :--- | :--- | :--- |
| `PORT` | Port for the Express server | `5000` |
| `NODE_ENV` | Application environment | `development` |
| `CORS_ORIGIN` | Allowed frontend origin | `http://localhost:5173` |
| `DATABASE_URL` | PostgreSQL / Supabase connection string | `postgresql://user:password@localhost:5432/teamsync_ai` |
| `JWT_SECRET` | Secret key for signing JWT tokens | `your_jwt_secret_key_here` |
| `GEMINI_API_KEY` | Google Gemini API key | `your_google_gemini_api_key_here` |

---

## Development Roadmap

- **Week 1:** Project setup, repository structure, landing page, and Express health endpoint.
- **Weeks 2–3:** Database schema design (PostgreSQL/Supabase) and JWT authentication.
- **Weeks 4–5:** Student profile management and project CRUD endpoints.
- **Weeks 6–7:** Google Gemini API integration for teammate matching and skill-gap analysis.
- **Weeks 8–9:** Frontend dashboard, project discovery filters, and team workspace UI.
- **Weeks 10–11:** Testing, performance optimization, and deployment to Vercel & Render.

## Future Enhancements

- Real-time team chat and notifications.
- GitHub profile & repository analysis for automated skill verification.
- Calendar integration for automated meeting scheduling.
- Peer review and project showcase portfolio export.
