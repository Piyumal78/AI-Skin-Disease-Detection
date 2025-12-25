from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from utils.preprocess import preprocess_image
from utils.recommendation import get_risk_level
import io
from PIL import Image
import random # Mocking prediction for now

app = FastAPI()

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model here (Mocking for now)
# model = load_model("model/skin_model.h5")

@app.get("/")
def read_root():
    return {"message": "Skin Disease Detection API is running"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        # Read image
        contents = await file.read()
        image = Image.open(io.BytesIO(contents))
        
        # Preprocess
        processed_image = preprocess_image(image)
        
        # Predict (Mock logic)
        # prediction, confidence = model.predict(processed_image)
        
        conditions = ["Ringworm", "Melanoma", "Acne", "Eczema"]
        prediction = random.choice(conditions)
        confidence = round(random.uniform(0.70, 0.99), 2)
        
        # Risk Assessment
        risk = get_risk_level(prediction, confidence)
        
        return {
            "condition": prediction,
            "confidence": confidence,
            "risk": risk
        }
    except Exception as e:
        return {"error": str(e)}
