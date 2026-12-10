import os
import json
import io
import numpy as np
import tensorflow as tf

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "ecovision_model.keras")
CLASS_PATH = os.path.join(BASE_DIR, "class_names.json")

app = FastAPI(
    title="EcoVision AI",
    description="AI-Powered Smart Waste Management System"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = tf.keras.models.load_model(MODEL_PATH)

with open(CLASS_PATH, "r") as file:
    class_names = json.load(file)

suggestions = {
    "cardboard": "Reuse cardboard boxes or send clean cardboard for recycling.",
    "glass": "Separate glass items and send them to a glass recycling centre.",
    "metal": "Keep metal items separate for metal recycling.",
    "paper": "Keep paper dry and send it for paper recycling.",
    "plastic": "Clean plastic items and check local recycling rules.",
    "trash": "Place non-recyclable waste in the appropriate general waste bin."
}


@app.get("/")
def home():
    return {"message": "Welcome to EcoVision AI"}


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.get("/api/info")
def model_info():
    return {
        "project": "EcoVision",
        "model": "MobileNetV2",
        "classes": class_names,
        "ai_enabled": True
    }


@app.post("/api/predict")
async def predict(file: UploadFile = File(...)):
    if file.content_type not in ["image/jpeg", "image/png", "image/webp"]:
        raise HTTPException(
            status_code=400,
            detail="Please upload a JPG, PNG, or WEBP image."
        )

    try:
        contents = await file.read()

        img = Image.open(io.BytesIO(contents)).convert("RGB")
        img = img.resize((224, 224))

        img_array = np.array(img, dtype=np.float32)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = preprocess_input(img_array)

        predictions = model.predict(img_array, verbose=0)[0]

        predicted_index = int(np.argmax(predictions))
        predicted_class = class_names[predicted_index]
        confidence = float(predictions[predicted_index] * 100)

        all_predictions = {
            class_names[i]: round(float(predictions[i] * 100), 2)
            for i in range(len(class_names))
        }

        return {
            "predicted_waste": predicted_class,
            "confidence": round(confidence, 2),
            "suggestion": suggestions[predicted_class],
            "all_predictions": all_predictions
        }

    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
