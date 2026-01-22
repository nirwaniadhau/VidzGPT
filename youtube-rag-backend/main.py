from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from app.routes.rag_routes import router as rag_router

load_dotenv()

app = FastAPI(title="YouTube RAG Backend (Gemini)")

# CORS: important for Chrome extension later
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:8000",
        "http://localhost:8000",
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(rag_router)

@app.get("/")
def home():
    return {"message": "Backend running ✅"}
