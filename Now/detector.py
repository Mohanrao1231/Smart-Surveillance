from flask import Flask, request, jsonify
import torch
from PIL import Image
import io

# Load your trained YOLO model (replace with your .pt file)
model = torch.hub.load('ultralytics/yolov5', 'custom', path='waste_model.pt')

app = Flask(__name__)

@app.route("/analyze", methods=["POST"])
def analyze():
    file = request.files["image"]
    img = Image.open(io.BytesIO(file.read()))

    results = model(img)
    detections = results.pandas().xyxy[0].to_dict(orient="records")

    if len(detections) > 0:
        return jsonify({
            "violation": True,
            "type": detections[0]["name"],   # class name
            "confidence": str(round(float(detections[0]["confidence"]), 2))
        })
    else:
        return jsonify({"violation": False})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
