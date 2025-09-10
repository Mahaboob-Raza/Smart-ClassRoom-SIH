from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Dummy users (MVP only)
users = {
    "admin": {"password": "admin123", "role": "admin"},
    "hod": {"password": "hod123", "role": "hod"},
    "faculty": {"password": "faculty123", "role": "faculty"},
}

@app.route("/api/login", methods=["POST"])
def login():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    if username in users and users[username]["password"] == password:
        return jsonify({"success": True, "role": users[username]["role"]})
    else:
        return jsonify({"success": False, "message": "Invalid credentials"}), 401
