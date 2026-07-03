from fastapi import FastAPI
from app.api.endpoints import disease, protein, drugs, reports, assistant

app = FastAPI(
    title="DrugAI Discovery API",
    description="Backend API placeholders for the Cognizant Hackathon DrugAI Discovery platform.",
    version="0.1.0",
)

app.include_router(disease.router, prefix="", tags=["Disease"])
app.include_router(protein.router, prefix="", tags=["Protein"])
app.include_router(drugs.router, prefix="", tags=["Drugs"])
app.include_router(reports.router, prefix="", tags=["Reports"])
app.include_router(assistant.router, prefix="", tags=["Assistant"])
