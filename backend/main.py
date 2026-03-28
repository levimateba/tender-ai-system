from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel

from database import SessionLocal, Base, engine
from models import User

# Create tables automatically
Base.metadata.create_all(bind=engine)

app = FastAPI()


# ------------------------
# Pydantic Schemas
# ------------------------
class UserCreate(BaseModel):
    email: str
    password: str


# ------------------------
# DB Dependency
# ------------------------
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ------------------------
# REGISTER USER
# ------------------------
@app.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):
    new_user = User(
        email=user.email,
        password=user.password
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User created",
        "user_id": new_user.id
    }


# ------------------------
# LOGIN USER
# ------------------------
@app.post("/login")
def login(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(
        User.email == user.email,
        User.password == user.password
    ).first()

    if existing_user:
        return {"message": "Login successful"}

    return {"error": "Invalid credentials"}