# FastAPI Backend for Alumni Management

## Features
- FastAPI + SQLModel (SQLite)
- JWT auth (OAuth2 password flow)
- Alumni and Events CRUD
- CORS for Vite frontend

## Setup
1. Create and activate a virtual environment (recommended).
2. Install dependencies:

```
cd backend_fastapi
pip install -r requirements.txt
```

3. Create `.env`:

```
APP_NAME="Alumni API"
DATABASE_URL="sqlite:///./dev.db"
JWT_SECRET="replace-with-a-long-random-secret"
JWT_ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=10080
FRONTEND_ORIGIN="http://localhost:8080"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="your-google-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GOOGLE_REDIRECT_URI="http://127.0.0.1:5000/api/auth/google/callback"
```

4. Initialize database and optionally seed an admin user:

```
python -m backend_fastapi.app.cli init-db
python -m backend_fastapi.app.cli seed-admin --email admin@example.com --password changeme
```

5. Run the server:

```
uvicorn app.main:app --reload --port 5000
```

## API
- POST /api/auth/register (form or query: email, password, role?)
- POST /api/auth/login (OAuth2 password) → bearer token
- GET /api/auth/me
- GET /api/auth/google/login (redirect to Google)
- GET /api/auth/google/callback (handles Google response, returns JWT)
- CRUD /api/alumni (auth; updates allowed by owner or admin)
- CRUD /api/events (read public; write admin only)

## Notes
- Adjust `FRONTEND_ORIGIN` if your frontend runs elsewhere.
