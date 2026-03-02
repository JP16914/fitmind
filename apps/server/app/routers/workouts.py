from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class WorkoutSummaryIn(BaseModel):
    exercise: str
    reps: int
    duration_sec: int
    form_score: int

@router.post("/summary")
async def post_summary(body: WorkoutSummaryIn):
    # MVP stub: store session in Postgres later
    return {"saved": True, "summary": body.model_dump()}