import os
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS

# ✅ Local embeddings (FREE)
from langchain_community.embeddings import HuggingFaceEmbeddings

# ✅ Gemini for generation
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate

VECTOR_STORE = None


def build_faiss_index(transcript: str):
    """
    Indexing:
    transcript -> chunks -> local embeddings -> FAISS
    """
    global VECTOR_STORE

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200
    )

    docs = splitter.create_documents([transcript])

    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

    VECTOR_STORE = FAISS.from_documents(docs, embeddings)


def generate_answer(question: str) -> str:
    """
    Retrieval + Augmentation + Generation (Gemini)
    """
    global VECTOR_STORE

    if VECTOR_STORE is None:
        return "❌ No video indexed yet. Please call /process_video first."

    retriever = VECTOR_STORE.as_retriever(search_kwargs={"k": 4})
    retrieved_docs = retriever.invoke(question)

    context_text = "\n\n".join(doc.page_content for doc in retrieved_docs)

    prompt = PromptTemplate(
        template="""
You are a helpful assistant.
Answer ONLY from the provided transcript context.
If the context is insufficient, just say you don't know.

Context:
{context}

Question:
{question}
""",
        input_variables=["context", "question"]
    )

    final_prompt = prompt.format(context=context_text, question=question)

    llm = ChatGoogleGenerativeAI(
        model='models/gemini-2.5-flash',
        temperature=0.2,
        google_api_key=os.getenv("GOOGLE_API_KEY")  # keep your env key here
    )

    response = llm.invoke(final_prompt)
    return response.content
