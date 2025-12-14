from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from transformers import pipeline
from PIL import Image
import io

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for simplicity in dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the model
# Using a pipeline for easiest implementation
# 'umm-maybe/AI-image-detector' is a good candidate
print("Loading AI detection model... This may take a while on first run.")
try:
    classifier = pipeline("image-classification", model="umm-maybe/AI-image-detector")
    print("Model loaded successfully!")
except Exception as e:
    print(f"Error loading model: {e}")
    classifier = None

@app.get("/")
def read_root():
    return {"message": "AI Image Detector API is running"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if not classifier:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    try:
        # Read image
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
        
        # Predict
        results = classifier(image)
        # results is a list of dicts like [{'label': 'artificial', 'score': 0.99}, {'label': 'human', 'score': 0.01}]
        
        # Sort by score just in case
        results.sort(key=lambda x: x['score'], reverse=True)
        
        top_result = results[0]
        label = top_result['label']
        score = top_result['score']
        
        return {
            "label": label,
            "score": score,
            "details": results
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
