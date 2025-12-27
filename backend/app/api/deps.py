from sqlalchemy.orm import Session


def get_db():
    """Dependency for database session"""
    from ..database import SessionLocal
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
