from fastapi import APIRouter
from app.schemas.models import VideoRequest, ChatRequest, ChatResponse
from app.services.transcript_service import fetch_transcript_text
from app.services.rag_service import build_faiss_index, generate_answer

router = APIRouter()

@router.post("/process_video")
def process_video(payload: VideoRequest):
    transcript = fetch_transcript_text(payload.url)
    build_faiss_index(transcript)
    return {"status": "indexed", "message": "✅ Transcript indexed successfully"}

@router.post("/chat", response_model=ChatResponse)
def chat(payload: ChatRequest):
    answer = generate_answer(payload.question)
    return ChatResponse(answer=answer)
