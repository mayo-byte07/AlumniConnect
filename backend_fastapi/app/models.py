<<<<<<< HEAD
from typing import Optional
from datetime import datetime, date
from sqlmodel import SQLModel, Field, Relationship


class UserBase(SQLModel):
    email: str = Field(index=True)
    role: str = Field(default="ALUMNI")  # ADMIN | ALUMNI


class User(UserBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    password_hash: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    alumni: "Alumni" = Relationship(back_populates="user")


class UserRead(UserBase):
    id: int


class AlumniBase(SQLModel):
    first_name: str
    last_name: str
    graduation_year: int
    department: str
    current_position: Optional[str] = None
    company: Optional[str] = None
    bio: Optional[str] = None


class Alumni(AlumniBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id", unique=True)
    user: User = Relationship(back_populates="alumni")


class AlumniCreate(AlumniBase):
    pass


class AlumniRead(AlumniBase):
    id: int
    user_id: int


class EventBase(SQLModel):
    title: str
    description: Optional[str] = None
    date: date
    location: Optional[str] = None


class Event(EventBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class EventCreate(EventBase):
    pass


class EventRead(EventBase):
    id: int







=======
from typing import Optional
from datetime import datetime, date
from sqlmodel import SQLModel, Field, Relationship


class UserBase(SQLModel):
    email: str = Field(index=True)
    role: str = Field(default="ALUMNI")  # ADMIN | ALUMNI


class User(UserBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    password_hash: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    alumni: "Alumni" = Relationship(back_populates="user")


class UserRead(UserBase):
    id: int


class AlumniBase(SQLModel):
    first_name: str
    last_name: str
    graduation_year: int
    department: str
    current_position: Optional[str] = None
    company: Optional[str] = None
    bio: Optional[str] = None


class Alumni(AlumniBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id", unique=True)
    user: User = Relationship(back_populates="alumni")


class AlumniCreate(AlumniBase):
    pass


class AlumniRead(AlumniBase):
    id: int
    user_id: int


class EventBase(SQLModel):
    title: str
    description: Optional[str] = None
    date: date
    location: Optional[str] = None


class Event(EventBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class EventCreate(EventBase):
    pass


class EventRead(EventBase):
    id: int



>>>>>>> db2c2f94040915e3d5c80361d53410289d0b1b09
