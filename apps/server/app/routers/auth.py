from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from sqlalchemy import select

from app.db.session import AsyncSessionLocal
from app.db.models import User
from app.core.security import hash_password, verify_password, make_access_token, make_refresh_token

router = APIRouter()

class SignupIn(BaseModel):
    email: EmailStr
    password: str

class AuthOut(BaseModel):
    access_token: str
    refresh_token: str

@router.post("/signup", response_model=AuthOut)
async def signup(body: SignupIn):
    async with AsyncSessionLocal() as s:
        exists = await s.execute(select(User).where(User.email == body.email))
        if exists.scalar_one_or_none():
            raise HTTPException(status_code=409, detail="Email already exists")

        u = User(email=body.email, password_hash=hash_password(body.password))
        s.add(u)
        await s.commit()
        await s.refresh(u)

        access = make_access_token(str(u.id))
        refresh, _exp = make_refresh_token(str(u.id))  # store in DynamoDB later
        return {"access_token": access, "refresh_token": refresh}

@router.post("/login", response_model=AuthOut)
async def login(body: SignupIn):
    async with AsyncSessionLocal() as s:
        res = await s.execute(select(User).where(User.email == body.email))
        u = res.scalar_one_or_none()
        if not u or not verify_password(body.password, u.password_hash):
            raise HTTPException(status_code=401, detail="Invalid credentials")

        access = make_access_token(str(u.id))
        refresh, _exp = make_refresh_token(str(u.id))
        return {"access_token": access, "refresh_token": refresh}