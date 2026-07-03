from fastapi import APIRouter

router = APIRouter()

@router.get("/ai-assistant")
async def ai_assistant(prompt: str = ""):
    return {
        "prompt": prompt,
        "reply": "This is a placeholder response from the AI research assistant.",
    }
