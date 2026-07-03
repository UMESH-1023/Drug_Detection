from fastapi import APIRouter

router = APIRouter()

@router.get("/protein")
async def get_protein(target: str = ""):
    return {
        "target": target,
        "protein": None,
        "message": "Protein endpoint placeholder response.",
    }
