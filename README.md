# 🎓 AlumniConnect
### Connecting Students, Alumni & Institutions on One Platform

<p align="center">
  <strong>A Centralized Alumni Management & Networking Platform</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/SQLite-Database-003B57?logo=sqlite&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?logo=tailwindcss&logoColor=white" />
</p>

---

## 📌 Overview

**AlumniConnect** is a centralized alumni management and networking platform designed to bridge the gap between students, alumni, and educational institutions.

Many colleges rely on scattered spreadsheets, informal messaging groups, and disconnected communication channels to maintain alumni relationships. This makes it difficult to manage alumni records, organize events, facilitate mentorship, and maintain long-term engagement.

AlumniConnect addresses this challenge by providing a unified digital platform where institutions can manage alumni information while enabling graduates to maintain their profiles, connect with their community, and participate in institutional activities.

The platform aims to transform traditional alumni management into a more organized, accessible, and collaborative digital experience.

## 🎯 Problem Statement

Educational institutions often face challenges such as:

- Fragmented and outdated alumni databases.
- Difficulty maintaining communication with graduates.
- Limited opportunities for student-alumni interaction.
- Inefficient management of alumni events and activities.
- Lack of centralized alumni information.
- Difficulty tracking alumni career progression and engagement.

## 💡 Proposed Solution

AlumniConnect provides a centralized platform that brings alumni information and engagement activities together.

It introduces a structured environment for alumni registration, profile management, directory access, institutional administration, and event management.

The platform is designed to support future expansion into mentorship programs, career opportunities, analytics, and alumni-driven institutional initiatives.

## ✨ Features

### 👨‍💼 Administrator Dashboard
- Dedicated administrator interface.
- Alumni record management.
- Add and maintain alumni information.
- View alumni directory information.
- Administrative overview and activity interface.

### 🎓 Alumni Portal
- Alumni registration and login.
- Personalized alumni dashboard.
- Alumni profile creation and updates.
- Professional information management.
- Graduation year and department details.

### 🗂️ Centralized Alumni Directory
- Centralized alumni records.
- Public alumni directory endpoints.
- Alumni information including name, department, graduation year, company, and current position.
- Structured alumni data management.

### 📅 Event Management
- Event creation and management through the backend.
- Event information including title, description, date, and location.
- Event listing and retrieval.
- Administrator-controlled event operations.

### 🔐 Authentication
- JWT-based authentication.
- Password hashing and verification.
- Role-based administrator authorization for protected backend operations.
- Optional Google OAuth integration.

### 🎨 Modern User Interface
- Responsive React interface.
- Tailwind CSS styling.
- Reusable shadcn/ui components.
- Interactive dashboards and navigation.
- Lucide icon integration.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui, Radix UI |
| Icons | Lucide React |
| Routing | React Router DOM |
| State / Data Utilities | TanStack React Query |
| Backend | Python, FastAPI |
| ORM | SQLModel, SQLAlchemy |
| Database | SQLite (default configuration) |
| Validation | Pydantic |
| Authentication | JWT, Passlib, bcrypt |
| OAuth | Authlib, Google OAuth |
| Additional Integration | Supabase JavaScript client |

## 🏗️ System Architecture

AlumniConnect follows a client-server architecture.

```mermaid
flowchart TB
    U[Users]
    U --> F[React + TypeScript Frontend]
    F -->|REST API / HTTP| B[FastAPI Backend]
    B --> A[Authentication & Authorization]
    B --> P[Alumni Management]
    B --> E[Event Management]
    A --> D[(SQLite Database)]
    P --> D
    E --> D
    G[Google OAuth] -. Optional .-> B
```

### Architecture Components

**Frontend:** React and TypeScript provide the user interface, dashboards, navigation, and API integration.

**Backend:** FastAPI handles HTTP requests, authentication, alumni operations, event operations, and business logic.

**Database:** SQLModel and SQLite provide relational data persistence. The configuration also supports database URLs compatible with SQLAlchemy.

**Authentication:** JWT tokens authenticate protected requests, while password hashing protects stored passwords.

## 📂 Project Structure

```text
AlumniConnect/
│
├── backend_fastapi/
│   ├── app/
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── db.py
│   │   │
│   │   ├── routers/
│   │   │   ├── auth.py
│   │   │   ├── alumni.py
│   │   │   ├── events.py
│   │   │   └── google_oauth.py
│   │   │
│   │   ├── cli.py
│   │   ├── deps.py
│   │   ├── models.py
│   │   ├── security.py
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   └── ui/
│   ├── hooks/
│   ├── lib/
│   │   ├── supabase.ts
│   │   └── utils.ts
│   ├── pages/
│   │   ├── About.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── AlumniDashboard.tsx
│   │   ├── Contact.tsx
│   │   ├── Demo.tsx
│   │   ├── Index.tsx
│   │   ├── Profile.tsx
│   │   ├── SignIn.tsx
│   │   └── SignUp.tsx
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- Python 3.10+
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mayo-byte07/AlumniConnect.git

cd AlumniConnect
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure the Frontend

Create a `.env.local` file in the project root:

```env
VITE_API_BASE_URL=http://127.0.0.1:5000
```

### 4. Configure the Backend

Navigate to the backend directory:

```bash
cd backend_fastapi
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it.

**Windows:**

```bash
.venv\Scripts\activate
```

**Linux / macOS:**

```bash
source .venv/bin/activate
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

### 5. Configure Backend Environment Variables

Create a `.env` file inside `backend_fastapi/`:

```env
APP_NAME="AlumniConnect API"

DATABASE_URL="sqlite:///./dev.db"

JWT_SECRET="replace-with-a-secure-random-secret"
JWT_ALGORITHM="HS256"

ACCESS_TOKEN_EXPIRE_MINUTES=10080

FRONTEND_ORIGIN="http://localhost:8080"

# Optional Google OAuth configuration
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GOOGLE_REDIRECT_URI="http://127.0.0.1:5000/api/auth/google/callback"
```

Never commit real secrets or credentials to GitHub.

### 6. Start the Backend

From inside `backend_fastapi/`:

```bash
uvicorn app.main:app --reload --port 5000
```

Backend will be available at:

```text
http://127.0.0.1:5000
```

Interactive API documentation:

```text
http://127.0.0.1:5000/docs
```

### 7. Start the Frontend

Open another terminal in the project root:

```bash
npm run dev
```

Frontend will be available at:

```text
http://localhost:8080
```

## 🔌 API Endpoints

The backend exposes RESTful endpoints through FastAPI.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate and receive JWT |
| GET | `/api/auth/me` | Retrieve authenticated user |
| GET | `/api/auth/google/login` | Start Google OAuth |
| GET | `/api/auth/google/callback` | Handle Google OAuth callback |

### Alumni Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/alumni/` | List authenticated alumni records |
| POST | `/api/alumni/` | Create alumni record |
| GET | `/api/alumni/me` | Retrieve own alumni profile |
| POST | `/api/alumni/me` | Create own alumni profile |
| PUT | `/api/alumni/me` | Update own alumni profile |
| GET | `/api/alumni/{id}` | Retrieve alumni record |
| PUT | `/api/alumni/{id}` | Update alumni record |
| DELETE | `/api/alumni/{id}` | Delete alumni record |

### Public Alumni Directory

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/public-alumni/` | Retrieve public alumni records |
| POST | `/api/public-alumni/` | Add a public alumni record |

### Events

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events/` | List events |
| POST | `/api/events/` | Create an event (admin) |
| GET | `/api/events/{id}` | Retrieve an event |
| PUT | `/api/events/{id}` | Update an event (admin) |
| DELETE | `/api/events/{id}` | Delete an event (admin) |

### Health Check

```http
GET /health
```

Example response:

```json
{
  "status": "ok"
}
```

## 🔐 Security

The backend includes:

- JWT-based authentication.
- Password hashing using bcrypt.
- Protected API routes.
- Administrator authorization checks.
- Environment-based application configuration.
- CORS configuration for frontend communication.

Production deployments should additionally enforce strict input validation, secure cookie or token handling, appropriate database permissions, rate limiting, HTTPS, and restricted public write access.

## 🚀 Future Enhancements

The platform is designed to evolve into a comprehensive institutional alumni ecosystem.

Planned areas of expansion include:

- 🤝 Student-alumni mentorship matching.
- 💼 Job and internship opportunity management.
- 📊 Advanced alumni engagement analytics.
- 📅 Event registration and attendance tracking.
- 🔔 Automated email and in-app notifications.
- 💬 Alumni-student communication.
- 💰 Alumni donations and fundraising management.
- 🧠 AI-powered career recommendations.
- 📄 Alumni resume and profile intelligence.
- 📈 Career progression and placement insights.

## 🎯 Project Vision

Our vision is to build a connected academic ecosystem where institutions can maintain lifelong relationships with their graduates.

AlumniConnect aims to turn alumni networks into active communities that encourage mentorship, professional growth, collaboration, and institutional development.

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

```bash
git checkout -b feature/your-feature
git commit -m "Add: your feature"
git push origin feature/your-feature
```

## 👨‍💻 Author

**Piyush Singh**

GitHub: [@mayo-byte07](https://github.com/mayo-byte07)

Project: [AlumniConnect](https://github.com/mayo-byte07/AlumniConnect)

---

<p align="center">
  Built with ❤️ to strengthen the connection between students, alumni, and institutions.
</p>
