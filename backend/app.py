from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return "Backend Running"

@app.route("/process", methods=["POST"])
def process():
    data = request.get_json()
    return jsonify({"message": "Hello " + data["name"]})

app.run(host="0.0.0.0", port=5000)