from datetime import datetime, timedelta, timezone
from jose import jwt
from passlib.context import CryptContext
from app.core.config import settings

pwd = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(p: str) -> str:
    return pwd.hash(p)

def verify_password(p: str, hashed: str) -> bool:
    return pwd.verify(p, hashed)

def make_access_token(sub: str) -> str:
    exp = datetime.now(timezone.utc) + timedelta(minutes=settings.jwt_access_minutes)
    return jwt.encode({"sub": sub, "exp": exp}, settings.jwt_secret, algorithm="HS256")

def make_refresh_token(sub: str) -> tuple[str, int]:
    exp_dt = datetime.now(timezone.utc) + timedelta(days=settings.refresh_days)
    exp_ts = int(exp_dt.timestamp())
    token = jwt.encode({"sub": sub, "exp": exp_dt}, settings.jwt_secret, algorithm="HS256")
    return token, exp_ts