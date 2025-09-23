<<<<<<< HEAD
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import RedirectResponse
from sqlmodel import Session, select
from authlib.integrations.starlette_client import OAuth
from starlette.requests import Request
from ..core.config import settings
from ..core.db import get_session
from ..models import User
from ..security import create_access_token, hash_password


router = APIRouter(prefix="/api/auth/google", tags=["auth"])


def get_oauth() -> OAuth:
    oauth = OAuth()
    oauth.register(
        name="google",
        client_id=settings.google_client_id,
        client_secret=settings.google_client_secret,
        server_metadata_url="https://accounts.google.com/.well-known/openid-configuration",
        client_kwargs={"scope": "openid email profile"},
    )
    return oauth


@router.get("/login")
async def google_login(request: Request):
    if not settings.google_client_id or not settings.google_client_secret:
        raise HTTPException(status_code=500, detail="Google OAuth not configured")
    oauth = get_oauth()
    redirect_uri = settings.google_redirect_uri
    return await oauth.google.authorize_redirect(request, redirect_uri)


@router.get("/callback")
async def google_callback(request: Request, session: Session = Depends(get_session)):
    oauth = get_oauth()
    token = await oauth.google.authorize_access_token(request)
    userinfo = token.get("userinfo") or {}
    email = userinfo.get("email")
    if not email:
        raise HTTPException(status_code=400, detail="No email from Google")

    user = session.exec(select(User).where(User.email == email)).first()
    if not user:
        # Create user with a random password hash placeholder
        user = User(email=email, role="ALUMNI", password_hash=hash_password("oauth-google"))
        session.add(user)
        session.commit()
        session.refresh(user)

    jwt_token = create_access_token(user.id)
    # Simple JSON response; in production, redirect to frontend with the token (e.g., as URL hash)
    return {"access_token": jwt_token, "token_type": "bearer", "user": {"id": user.id, "email": user.email, "role": user.role}}






=======
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import RedirectResponse
from sqlmodel import Session, select
from authlib.integrations.starlette_client import OAuth
from starlette.requests import Request
from ..core.config import settings
from ..core.db import get_session
from ..models import User
from ..security import create_access_token, hash_password


router = APIRouter(prefix="/api/auth/google", tags=["auth"])


def get_oauth() -> OAuth:
    oauth = OAuth()
    oauth.register(
        name="google",
        client_id=settings.google_client_id,
        client_secret=settings.google_client_secret,
        server_metadata_url="https://accounts.google.com/.well-known/openid-configuration",
        client_kwargs={"scope": "openid email profile"},
    )
    return oauth


@router.get("/login")
async def google_login(request: Request):
    if not settings.google_client_id or not settings.google_client_secret:
        raise HTTPException(status_code=500, detail="Google OAuth not configured")
    oauth = get_oauth()
    redirect_uri = settings.google_redirect_uri
    return await oauth.google.authorize_redirect(request, redirect_uri)


@router.get("/callback")
async def google_callback(request: Request, session: Session = Depends(get_session)):
    oauth = get_oauth()
    token = await oauth.google.authorize_access_token(request)
    userinfo = token.get("userinfo") or {}
    email = userinfo.get("email")
    if not email:
        raise HTTPException(status_code=400, detail="No email from Google")

    user = session.exec(select(User).where(User.email == email)).first()
    if not user:
        # Create user with a random password hash placeholder
        user = User(email=email, role="ALUMNI", password_hash=hash_password("oauth-google"))
        session.add(user)
        session.commit()
        session.refresh(user)

    jwt_token = create_access_token(user.id)
    # Simple JSON response; in production, redirect to frontend with the token (e.g., as URL hash)
    return {"access_token": jwt_token, "token_type": "bearer", "user": {"id": user.id, "email": user.email, "role": user.role}}


>>>>>>> db2c2f94040915e3d5c80361d53410289d0b1b09
