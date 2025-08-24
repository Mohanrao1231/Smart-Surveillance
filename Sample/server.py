from flask import Flask, Response, render_template
import cv2
from ultralytics import YOLO  # YOLOv8

app = Flask(__name__)

# Your 4 IP camera streams
CAMERAS = {
    "cam1": "http://192.168.55.101:8080/video",
    "cam2": "http://192.168.55.102:8080/video",
    "cam3": "http://192.168.55.103:8080/video",
    "cam4": "http://192.168.55.104:8080/video"
}

# Load YOLO model
model = YOLO("yolov8n.pt")

def gen_frames(camera_url):
    cap = cv2.VideoCapture(camera_url)
    while True:
        success, frame = cap.read()
        if not success:
            break
        else:
            # Run YOLO inference
            results = model(frame, stream=True)
            for r in results:
                frame = r.plot()  # draw boxes/labels on frame

            # Encode frame
            ret, buffer = cv2.imencode('.jpg', frame)
            frame = buffer.tobytes()
            yield (b'--frame\r\n'
                   b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')

@app.route('/')
def index():
    return render_template("index.html")  # front-end with 4 video players

@app.route('/video_feed/<cam_id>')
def video_feed(cam_id):
    return Response(gen_frames(CAMERAS[cam_id]),
                    mimetype='multipart/x-mixed-replace; boundary=frame')

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000, debug=True)   