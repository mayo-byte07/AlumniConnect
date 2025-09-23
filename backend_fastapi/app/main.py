from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings
from .core.db import init_db
from .routers import auth as auth_router
from .routers import alumni as alumni_router
from .routers import events as events_router
from .routers import google_oauth as google_router
from .deps import get_current_user
from .models import User, UserRead


def create_app() -> FastAPI:
    app = FastAPI(title=settings.app_name)

    origins = list({
        settings.frontend_origin,
        "http://localhost:8080",
        "http://127.0.0.1:8080",
<<<<<<< HEAD
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://192.168.30.1:8080",
        "http://192.168.1.58:8080",
        "http://192.168.182.1:8080",
        "http://192.168.30.1:5173",
        "http://192.168.1.58:5173",
        "http://192.168.182.1:5173",
=======
        "http://192.168.30.1:8080",
        "http://192.168.1.58:8080",
        "http://192.168.182.1:8080",
>>>>>>> db2c2f94040915e3d5c80361d53410289d0b1b09
    })

    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.on_event("startup")
    def on_startup():
        init_db()

<<<<<<< HEAD
    # /me is now defined directly in the auth router using get_current_user
=======
    # Override /me dependency to use get_current_user
    @auth_router.router.get("/me", response_model=UserRead)  # type: ignore[attr-defined]
    def me(current_user: User = Depends(get_current_user)):
        return current_user
>>>>>>> db2c2f94040915e3d5c80361d53410289d0b1b09

    app.include_router(auth_router.router)
    app.include_router(alumni_router.router)
    app.include_router(events_router.router)
    app.include_router(google_router.router)

    @app.get("/")
    def root():
        return {"message": "Backend is working!"}

    @app.get("/health")
    def health():
        return {"status": "ok"}

    @app.get("/favicon.ico")
    def favicon():
        return {"message": "No favicon yet"}

    return app


app = create_app()


