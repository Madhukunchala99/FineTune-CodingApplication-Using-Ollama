
import os

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from groq import Groq, APIConnectionError, APIStatusError, RateLimitError


# ============================================================
# CONFIGURATION
# ============================================================

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
MODEL_NAME = "openai/gpt-oss-20b"

client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None

app = FastAPI(title="AI Coding Assistant API")


# ============================================================
# CORS CONFIGURATION
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "https://coding-ai-l4u64aep8-madhu-3a53.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# REQUEST MODEL
# ============================================================

class Question(BaseModel):
    prompt: str = Field(min_length=1, max_length=12000)


# ============================================================
# HEALTH CHECK
# ============================================================

@app.get("/")
def health():
    return {
        "status": "ok",
        "model": MODEL_NAME,
        "api_configured": client is not None,
    }


# ============================================================
# ASK CODING ASSISTANT
# ============================================================

@app.post("/ask")
def ask(data: Question):

    if client is None:
        raise HTTPException(
            status_code=503,
            detail="GROQ_API_KEY is not configured on the server."
        )

    try:
        completion = client.chat.completions.create(
            model=MODEL_NAME,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are an expert AI coding assistant. "
                        "Help users understand programming concepts, "
                        "debug errors, write clean code, and explain "
                        "solutions step by step. "
                        "Use Markdown and fenced code blocks when useful. "
                        "Be accurate, practical, and beginner-friendly."
                    ),
                },
                {
                    "role": "user",
                    "content": data.prompt,
                },
            ],
            max_completion_tokens=2048,
        )

        answer = completion.choices[0].message.content

        if not answer:
            raise HTTPException(
                status_code=502,
                detail="The AI model returned an empty response."
            )

        return {"response": answer.strip()}

    except RateLimitError:
        raise HTTPException(
            status_code=429,
            detail="AI request limit reached. Please try again later."
        )

    except APIConnectionError:
        raise HTTPException(
            status_code=502,
            detail="Could not connect to the AI inference service."
        )

    except APIStatusError:
        raise HTTPException(
            status_code=502,
            detail="The AI inference service returned an error."
        )
