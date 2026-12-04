# Noel S. David — Web Resume

Responsive React + Vite resume website backed by a FastAPI REST API and a version-controlled JSON data source.

## Architecture
- Frontend: React + Vite (Vercel)
- API: FastAPI (Render)
- Data source: `backend/data/resume.json`
- No database in this initial version. Supabase PostgreSQL can be added later without changing the frontend API contract.

## Local development

### Backend
```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\\Scripts\\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```
API docs: http://localhost:8000/docs

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173.

## Deploy
1. Deploy the backend on Render using `backend/render.yaml` (root directory: `backend`).
2. Set Render `CORS_ORIGINS` to your Vercel frontend URL.
3. Import this repository into Vercel and set the root directory to `frontend`.
4. Set Vercel environment variable `VITE_API_URL` to the Render API URL.

## Update resume
Edit `backend/data/resume.json`, commit and push. Redeploy the Render API if auto-deploy is disabled. The frontend also contains fallback data for when the API is unavailable.

## Future Supabase migration
Create PostgreSQL tables and replace the JSON-reading layer in `backend/app/main.py`, keeping `GET /api/resume` response structure unchanged.
