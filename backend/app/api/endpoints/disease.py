from fastapi import APIRouter

router = APIRouter()

@router.get("/search-disease")
async def search_disease(query: str = ""):
    return {
        "query": query,
        "results": [],
        "message": "Disease search placeholder response.",
    }
