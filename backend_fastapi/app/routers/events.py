<<<<<<< HEAD
from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from ..core.db import get_session
from ..models import Event, EventCreate, EventRead, User
from ..deps import get_current_user, require_admin


router = APIRouter(prefix="/api/events", tags=["events"])


@router.post("/", response_model=EventRead)
def create_event(data: EventCreate, session: Session = Depends(get_session), current_user: User = Depends(require_admin)):
    event = Event(**data.dict())
    session.add(event)
    session.commit()
    session.refresh(event)
    return event


@router.get("/", response_model=list[EventRead])
def list_events(session: Session = Depends(get_session)):
    items = session.exec(select(Event).order_by(Event.date)).all()
    return items


@router.get("/{event_id}", response_model=EventRead)
def get_event(event_id: int, session: Session = Depends(get_session)):
    item = session.get(Event, event_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    return item


@router.put("/{event_id}", response_model=EventRead)
def update_event(event_id: int, data: EventCreate, session: Session = Depends(get_session), current_user: User = Depends(require_admin)):
    item = session.get(Event, event_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    for k, v in data.dict().items():
        setattr(item, k, v)
    session.add(item)
    session.commit()
    session.refresh(item)
    return item


@router.delete("/{event_id}")
def delete_event(event_id: int, session: Session = Depends(get_session), current_user: User = Depends(require_admin)):
    item = session.get(Event, event_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    session.delete(item)
    session.commit()
    return {"ok": True}







=======
from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from ..core.db import get_session
from ..models import Event, EventCreate, EventRead, User
from ..deps import get_current_user, require_admin


router = APIRouter(prefix="/api/events", tags=["events"])


@router.post("/", response_model=EventRead)
def create_event(data: EventCreate, session: Session = Depends(get_session), current_user: User = Depends(require_admin)):
    event = Event(**data.dict())
    session.add(event)
    session.commit()
    session.refresh(event)
    return event


@router.get("/", response_model=list[EventRead])
def list_events(session: Session = Depends(get_session)):
    items = session.exec(select(Event).order_by(Event.date)).all()
    return items


@router.get("/{event_id}", response_model=EventRead)
def get_event(event_id: int, session: Session = Depends(get_session)):
    item = session.get(Event, event_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    return item


@router.put("/{event_id}", response_model=EventRead)
def update_event(event_id: int, data: EventCreate, session: Session = Depends(get_session), current_user: User = Depends(require_admin)):
    item = session.get(Event, event_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    for k, v in data.dict().items():
        setattr(item, k, v)
    session.add(item)
    session.commit()
    session.refresh(item)
    return item


@router.delete("/{event_id}")
def delete_event(event_id: int, session: Session = Depends(get_session), current_user: User = Depends(require_admin)):
    item = session.get(Event, event_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    session.delete(item)
    session.commit()
    return {"ok": True}



>>>>>>> db2c2f94040915e3d5c80361d53410289d0b1b09
