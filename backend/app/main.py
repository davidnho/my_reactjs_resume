import json
import os
from pathlib import Path
from typing import Any
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

DATA_FILE = Path(os.getenv("RESUME_JSON_PATH", str(Path(__file__).resolve().parent.parent / "data" / "resume.json")))
app = FastAPI(title="Noel David Resume API", version="1.0.0")
origins = [x.strip() for x in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",") if x.strip()]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=False, allow_methods=["GET", "OPTIONS"], allow_headers=["*"])

@app.get("/")
def root():
    return {"message": "Noel David Resume API", "docs": "/docs", "health": "/health"}

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/api/resume")
def get_resume() -> dict[str, Any]:
    try:
        with DATA_FILE.open("r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        raise HTTPException(status_code=500, detail="Resume JSON data file was not found")
    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="Resume JSON data file contains invalid JSON")
