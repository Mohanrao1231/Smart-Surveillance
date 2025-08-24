from flask import Flask, Response, stream_with_context
import json, time

app = Flask(__name__)

# Dummy detection: returns True every 5 seconds
def detect_objects():
    return int(time.time()) % 5 == 0

@app.route('/alerts')
def alerts():
    def generate():
        while True:
            if detect_objects():
                alert_data = {
                    "alert": "Littering Detected",
                    "camera": "PhoneCam"
                }
                yield f"data: {json.dumps(alert_data)}\n\n"
            time.sleep(1)
    return Response(stream_with_context(generate()), mimetype="text/event-stream")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
