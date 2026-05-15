from fastapi import FastAPI
import cv2
import numpy as np
import time

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "VisionOps AI Service is Online", "version": "1.0.0"}

@app.get("/api/analyze")
def analyze_frame():
    # This is a placeholder for where the real AI logic goes
    # In a real scenario, we would capture a frame from an RTSP camera
    
    # Simulating a detection
    detection_found = np.random.choice([True, False], p=[0.3, 0.7])
    
    if detection_found:
        return {
            "detected": True,
            "object": "Person",
            "confidence": 0.92,
            "timestamp": time.time()
        }
    
    return {"detected": False}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
