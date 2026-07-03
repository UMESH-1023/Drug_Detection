from fastapi import APIRouter

router = APIRouter()

@router.get("/reports")
async def get_reports(report_type: str = "summary"):
    return {
        "report_type": report_type,
        "reports": [],
        "message": "Reports placeholder response.",
    }
