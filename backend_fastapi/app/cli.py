from __future__ import annotations

import argparse
import sys
from sqlmodel import Session, select

from .core.db import init_db, engine
from .models import User
from .security import hash_password


def init_database() -> None:
    init_db()


def seed_admin(email: str, password: str, role: str = "ADMIN") -> None:
    with Session(engine) as session:
        existing = session.exec(select(User).where(User.email == email)).first()
        if existing:
            print(f"Admin already exists: {email}")
            return
        user = User(email=email, password_hash=hash_password(password), role=role)
        session.add(user)
        session.commit()
        print(f"Created admin user: {email}")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Alumni API DB utilities")
    sub = parser.add_subparsers(dest="command", required=True)

    sub.add_parser("init-db", help="Create database tables if missing")

    seed = sub.add_parser("seed-admin", help="Create an initial admin user")
    seed.add_argument("--email", required=True)
    seed.add_argument("--password", required=True)

    args = parser.parse_args(argv)

    if args.command == "init-db":
        init_database()
        print("Database initialized.")
        return 0

    if args.command == "seed-admin":
        seed_admin(args.email, args.password)
        return 0

    return 1


if __name__ == "__main__":
    raise SystemExit(main())


