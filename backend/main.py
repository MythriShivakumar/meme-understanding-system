from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os
from typing import List, Optional
from pydantic import BaseModel

app = FastAPI(title="Meme Understanding System API")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MemeAnalysisResponse(BaseModel):
    meme_summary: str
    template_detected: Optional[str]
    origin: Optional[str]
    interpretations: List[str]
    slang_breakdown: List[str]
    funny_explanation: str

@app.get("/")
async def root():
    return {"message": "Welcome to the Meme Understanding System API"}

from services.ocr_service import ocr_service
from services.vision_service import vision_service
from services.rag_service import rag_service
from services.llm_service import llm_service

@app.post("/analyze-meme", response_model=MemeAnalysisResponse)
async def analyze_meme(file: UploadFile = File(...), text_url: Optional[str] = None):
    try:
        # Read file contents
        contents = await file.read()
        
        # 1. OCR Extraction
        ocr_text = ocr_service.extract_text(contents)
        
        # 2. Visual Understanding
        visual_context = vision_service.understand_image(contents)
        
        # 3. Retrieve cultural references (using combined OCR and visual info)
        query = f"{ocr_text} {visual_context}"
        retrieved_references = rag_service.retrieve_references(query)
        
        # 4. Generate funny Gen-Z explanation
        analysis = llm_service.generate_explanation(ocr_text, visual_context, retrieved_references)
        
        return analysis
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
