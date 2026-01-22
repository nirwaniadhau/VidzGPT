# VidzGPT 🎥🤖
Chat with any YouTube video using RAG (Retrieval-Augmented Generation)

VidzGPT is a Chrome Extension + FastAPI backend project that lets you:
- Automatically fetch YouTube transcripts
- Index them using local embeddings + FAISS vector store
- Ask questions and get answers using Gemini (Google Generative AI)

---

## ✨ Features
✅ Auto-detect current YouTube video  
✅ Fetch transcript and build vector index  
✅ Retrieval-based answers (RAG)  
✅ Gemini-powered response generation  
✅ Modern glassmorphism extension UI  
✅ Works locally (no paid vector DB required)

---

## 🧠 Tech Stack

### Backend
- **FastAPI**
- **LangChain**
- **FAISS** (Vector store)
- **Sentence Transformers** (Local embeddings)
- **Gemini API** (Answer generation)
- **YouTube Transcript API**

### Frontend
- **Chrome Extension (Manifest V3)**
- HTML + CSS + JavaScript

---

## 📁 Project Structure





---

## ✅ Setup Instructions (Local)

### 1️⃣ Clone Repository
```bash
git clone https://github.com/<your-username>/VidzGPT.git
cd VidzGPT



## 🚀 Backend Setup (FastAPI)

### 2️⃣ Create virtual environment
`python -m venv venv`

### 3️⃣ Activate venv (Windows CMD)
`venv\Scripts\activate`

### 4️⃣ Install dependencies
`pip install -r requirements.txt`

### 5️⃣ Create `.env` file  
Inside `youtube-rag-backend/.env`:

`GOOGLE_API_KEY=YOUR_GEMINI_API_KEY_HERE`

### 6️⃣ Start backend server
`cd youtube-rag-backend`  
`python -m uvicorn main:app`

✅ **Backend runs at:** `http://127.0.0.1:8000`

---

## 🧩 Chrome Extension Setup

### 7️⃣ Load extension manually
- Open Chrome  
- Go to: `chrome://extensions/`  
- Enable ✅ Developer Mode  
- Click ✅ Load unpacked  
- Select folder: `youtube-rag-extension/`

---

## 🧪 How to Use
- Start backend server ✅  
- Open any YouTube video  
- Open VidzGPT extension popup  
- Ask questions like:
  - "Summarize this video"
  - "What is the main topic?"
  - "Explain the key points"
  - "Give me 5 takeaways"
