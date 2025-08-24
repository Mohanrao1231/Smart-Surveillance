from flask import Flask, send_from_directory

app = Flask(__name__)

# Serve index.html
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')  # current folder

# Serve CSS, JS, and other static files
@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('.', path)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
