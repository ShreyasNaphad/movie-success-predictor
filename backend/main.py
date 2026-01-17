from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from .model_utils import model_manager

app = FastAPI(title="Movie Success Predictor API")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the actual frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictionRequest(BaseModel):
    actors: List[str]
    directors: List[str]
    genres: List[str]
    runtime: int
    year: int

@app.get("/metadata")
async def get_metadata():
    """Returns lists of actors, directors, genres, and valid ranges."""
    try:
        return model_manager.get_metadata()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict")
async def predict_success(request: PredictionRequest):
    """Predicts movie success based on inputs."""
    try:
        result = model_manager.predict(
            actors=request.actors,
            directors=request.directors,
            selected_genres=request.genres,
            runtime=request.runtime,
            year=request.year
        )
        return result
    except Exception as e:
        print(f"Prediction Error: {e}")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
