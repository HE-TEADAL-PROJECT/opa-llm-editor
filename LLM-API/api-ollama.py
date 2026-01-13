from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests
import logging
from typing import Any

app = FastAPI(title="Rego Policy Generator")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class PolicyRequest(BaseModel):
    description: str

class PolicyResponse(BaseModel):
    rego_code: str

OLLAMA_API_URL = "http://localhost:11434/api/generate"
OLLAMA_MODEL = "gemma3:12b"

@app.post("/generate-policy", response_model=PolicyResponse)
async def generate_policy(request: PolicyRequest, background_tasks: BackgroundTasks):
    try:
        prompt = request.description
        
        response = requests.post(
            OLLAMA_API_URL,
            json={
                "model": OLLAMA_MODEL,
                "prompt": prompt,
                "system": open("system-instructions.txt", "r").read().strip(),
                "stream": False,
                "options": {
                    "temperature": 0.5,
                    "num_predict": 2000
                }
            }
        )
        
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail="Error from Ollama API")
        
        ollama_response = response.json()
        response_text = ollama_response.get("response", "")
        
        rego_code = response_text
        
        background_tasks.add_task(log_interaction, request, rego_code)
        
        return PolicyResponse(
            rego_code=rego_code
        )
    
    except Exception as e:
        logger.error(f"Error generating policy: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


async def log_interaction(request: PolicyRequest, rego_code: str):
    logger.info(f"Policy generated for: {request.description[:50]}...")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)