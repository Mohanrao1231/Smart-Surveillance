import cv2
from ultralytics import YOLO

# Replace with your phone IP camera URL
CAMERA_URL = "http://192.168.55.105:8080/video"

model = YOLO("yolov8n.pt")

def get_alerts():
    cap = cv2.VideoCapture(CAMERA_URL)
    alerts = []
    ret, frame = cap.read()
    if not ret:
        return alerts

    results = model(frame)
    for result in results:
        for box in result.boxes:
            cls_id = int(box.cls[0])
            conf = float(box.conf[0])
            if conf > 0.5:
                alerts.append({
                    "alert": f"Detected object ID {cls_id}",
                    "camera": "PhoneCam",
                    "confidence": conf
                })
    cap.release()
    return alerts
