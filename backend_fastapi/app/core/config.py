<<<<<<< HEAD
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Alumni API"
    database_url: str = "sqlite:///./dev.db"
    jwt_secret: str = "change-me"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24 * 7
    frontend_origin: str = "http://localhost:5173"
    google_client_id: str | None = None
    google_client_secret: str | None = None
    google_redirect_uri: str = "http://127.0.0.1:5000/api/auth/google/callback"

    class Config:
        env_file = ".env"


settings = Settings()



=======
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Alumni API"
    database_url: str = "sqlite:///./dev.db"
    jwt_secret: str = "change-me"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24 * 7
    frontend_origin: str = "http://localhost:8080"
    google_client_id: str | None = None
    google_client_secret: str | None = None
    google_redirect_uri: str = "http://127.0.0.1:5000/api/auth/google/callback"

    class Config:
        env_file = ".env"


settings = Settings()



>>>>>>> db2c2f94040915e3d5c80361d53410289d0b1b09
