# FitMind (v3) — Local Dev

## Prereqs
- Node 18+ (or 20+)
- Python 3.12
- Docker Desktop

## Start infra (Postgres + DynamoDB Local)
cd infra
docker compose up -d

## Start backend
cd ../apps/api
python -m venv .venv
# mac/linux
source .venv/bin/activate
# windows powershell
# .\.venv\Scripts\Activate.ps1

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

## Start frontend
cd ../web
npm i
npm run dev

Frontend: http://localhost:3000
Backend health: http://localhost:8000/api/health"# fitmind" 
"# fitmind-hackathon" 
