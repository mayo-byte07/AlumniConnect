from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from ..core.db import get_session
from ..models import Alumni, AlumniCreate, AlumniRead, User, PublicAlumni, PublicAlumniCreate, PublicAlumniRead
from ..deps import get_current_user


router = APIRouter(prefix="/api/alumni", tags=["alumni"])


@router.get("/me", response_model=AlumniRead)
def get_my_alumni_profile(session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    item = session.exec(select(Alumni).where(Alumni.user_id == current_user.id)).first()
    if not item:
        raise HTTPException(status_code=404, detail="Profile not found")
    return item


@router.post("/me", response_model=AlumniRead)
def create_my_alumni_profile(data: AlumniCreate, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    existing = session.exec(select(Alumni).where(Alumni.user_id == current_user.id)).first()
    if existing:
        raise HTTPException(status_code=400, detail="Profile already exists")
    alumni = Alumni(**data.dict(), user_id=current_user.id)
    session.add(alumni)
    session.commit()
    session.refresh(alumni)
    return alumni


@router.put("/me", response_model=AlumniRead)
def update_my_alumni_profile(data: AlumniCreate, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    item = session.exec(select(Alumni).where(Alumni.user_id == current_user.id)).first()
    if not item:
        raise HTTPException(status_code=404, detail="Profile not found")
    for k, v in data.dict().items():
        setattr(item, k, v)
    session.add(item)
    session.commit()
    session.refresh(item)
    return item


@router.post("/", response_model=AlumniRead)
def create_alumni(data: AlumniCreate, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    existing = session.exec(select(Alumni).where(Alumni.user_id == current_user.id)).first()
    if existing:
        raise HTTPException(status_code=400, detail="Profile already exists")
    alumni = Alumni(**data.dict(), user_id=current_user.id)
    session.add(alumni)
    session.commit()
    session.refresh(alumni)
    return alumni


@router.get("/", response_model=list[AlumniRead])
def list_alumni(session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    items = session.exec(select(Alumni)).all()
    return items


@router.get("/{alumni_id}", response_model=AlumniRead)
def get_alumni(alumni_id: int, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    item = session.get(Alumni, alumni_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    return item


@router.put("/{alumni_id}", response_model=AlumniRead)
def update_alumni(alumni_id: int, data: AlumniCreate, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    item = session.get(Alumni, alumni_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    if item.user_id != current_user.id and current_user.role != "ADMIN":
        raise HTTPException(status_code=403, detail="Forbidden")
    for k, v in data.dict().items():
        setattr(item, k, v)
    session.add(item)
    session.commit()
    session.refresh(item)
    return item


@router.delete("/{alumni_id}")
def delete_alumni(alumni_id: int, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    item = session.get(Alumni, alumni_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    if item.user_id != current_user.id and current_user.role != "ADMIN":
        raise HTTPException(status_code=403, detail="Forbidden")
    session.delete(item)
    session.commit()
    return {"ok": True}


# Public alumni directory (no auth required for demo)
public_router = APIRouter(prefix="/api/public-alumni", tags=["public-alumni"])


@public_router.get("/", response_model=list[PublicAlumniRead])
def public_list(session: Session = Depends(get_session)):
    return session.exec(select(PublicAlumni)).all()


@public_router.post("/", response_model=PublicAlumniRead)
def public_create(data: PublicAlumniCreate, session: Session = Depends(get_session)):
    item = PublicAlumni(**data.dict())
    session.add(item)
    session.commit()
    session.refresh(item)
    return item






