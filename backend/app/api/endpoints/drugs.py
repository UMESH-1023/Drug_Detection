from fastapi import APIRouter

router = APIRouter()

@router.get("/drugs")
async def list_drugs(disease: str = ""):
    return {
        "disease": disease,
        "drugs": [],
        "message": "Drug list placeholder response.",
    }
