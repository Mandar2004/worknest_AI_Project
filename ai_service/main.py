import os
from flask import Flask, request, jsonify
from flask_cors import CORS
# import tensorflow as tf
import numpy as np
import random

app = Flask(__name__)
CORS(app)

# Load Model (Mocking the loading process)
# model = tf.keras.models.load_model('model/counterfeit_detection_v1.h5')
print("AI Model Loaded (Mocked)")

def analyze_image_features(image_file):
    """
    Simulate complex image analysis.
    In a real scenario, this would:
    1. Preprocess image (resize, normalize)
    2. Pass to model.predict()
    3. Return probability scores
    """
    # Mock confidence score calculation
    # Deterministic mock based on filename length or content for testing
    seed = len(image_file.filename) if image_file.filename else random.randint(0, 100)
    random.seed(seed)
    
    logo_score = random.uniform(0.7, 0.99)
    ocr_match = random.choice([True, True, False]) # 66% chance of text match
    
    return logo_score, ocr_match

@app.route('/', methods=['GET'])
def health_check():
    return jsonify({
        "status": "AI Service running", 
        "framework": "Mocked TensorFlow",
        "gpu_available": False
    })

@app.route('/verify', methods=['POST'])
def verify_product():
    if 'image' not in request.files:
        return jsonify({"error": "No image provided"}), 400
    
    file = request.files['image']
    serial_number = request.form.get('serial_number', '')
    
    if not file:
        return jsonify({"error": "Empty file"}), 400

    # Analysis
    logo_confidence, text_match = analyze_image_features(file)
    
    # Logic
    trust_score = int(logo_confidence * 100)
    verdict = "Authentic"
    details = []

    if logo_confidence < 0.8:
        verdict = "Suspicious"
        details.append("Logo geometry mismatch detected.")
        trust_score -= 20
        
    if not text_match and serial_number:
        verdict = "Counterfeit"
        details.append(f"Serial number '{serial_number}' not found on packaging.")
        trust_score -= 50
    elif serial_number:
        details.append("Serial number verified via OCR.")

    # Bound score
    trust_score = max(0, min(100, trust_score))
    
    if trust_score < 50:
        verdict = "Counterfeit"

    return jsonify({
        "trust_score": trust_score,
        "verdict": verdict,
        "details": details,
        "model_version": "v1.0.0-mock"
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    app.run(host='0.0.0.0', port=port)
