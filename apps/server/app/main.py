from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from mangum import Mangum

from app.routers.health import router as health_router
from app.routers.auth import router as auth_router
from app.routers.food import router as food_router
from app.routers.workouts import router as workouts_router

app = FastAPI(title="FitMind API", version="3.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router, prefix="/api")
app.include_router(auth_router, prefix="/api/auth")
app.include_router(food_router, prefix="/api/food")
app.include_router(workouts_router, prefix="/api/workouts")

# Spec: one-line Mangum handler for Lambda :contentReference[oaicite:6]{index=6}
handler = Mangum(app)