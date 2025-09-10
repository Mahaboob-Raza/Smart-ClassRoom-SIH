from flask import Flask, request, jsonify   # ✅ request + jsonify imported here
from flask_cors import CORS
import os
import datetime
import traceback                            # ✅ traceback imported
import jwt                                  # pip install PyJWT
import google.generativeai as genai

# Initialize Flask
app = Flask(__name__)
CORS(app)

# Secret key (change for production!)
SECRET_KEY = "supersecretkey"

# Demo admin user
ADMIN_USER = {"username": "admin", "password": "admin123"}

# Configure Gemini API
api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel("gemini-1.5-flash")
else:
    model = None


# ------------------ LOGIN ------------------
@app.route("/api/login", methods=["POST"])
def login():
    data = request.json
    if (
        data.get("username") == ADMIN_USER["username"]
        and data.get("password") == ADMIN_USER["password"]
    ):
        token = jwt.encode(
            {"user": "admin", "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=2)},
            SECRET_KEY,
            algorithm="HS256"
        )
        return jsonify({"token": token})
    return jsonify({"error": "Invalid credentials"}), 401


# ------------------ TOKEN VERIFY ------------------
def verify_token(req):
    token = req.headers.get("Authorization")
    if not token:
        return None
    try:
        decoded = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        return decoded["user"]
    except Exception:
        return None


# ------------------ GENERATE ------------------
@app.route("/api/generate", methods=["POST"])
def generate_timetable():
    user = verify_token(request)
    if not user:
        return jsonify({"error": "Unauthorized - please login again"}), 401

    data = request.json or {}

    # ✅ Extract subjects (no hours now)
    subjects = []
    for subj in data.get("subjects", []):
        if isinstance(subj, dict):
            subjects.append(f"{subj.get('name','')} ({subj.get('type','')})")
        else:
            subjects.append(str(subj))

    # ✅ Extract faculty (subjects array is converted to comma string)
    faculty = []
    for fac in data.get("faculty", []):
        if isinstance(fac, dict):
            fac_subjects = fac.get("subjects", [])
            if isinstance(fac_subjects, list):
                fac_subjects = ", ".join(fac_subjects)
            faculty.append(f"{fac.get('name','')} [Subjects: {fac_subjects}]")
        else:
            faculty.append(str(fac))

    # ✅ Strong prompt with rules
        # ✅ Strong prompt with rules
    prompt = f"""
        You are an academic timetable generator.

        Department: {data.get('department')}
        Year: {data.get('year')}
        Subjects: {", ".join(subjects)}
        Faculty: {", ".join(faculty)}

        Rules:
        - Days: Monday–Friday
        - Time: 10:00–16:40 (50 min per lecture, 6 periods/day)
        - Lunch default: 12:30–1:20
        - If a lab is scheduled in the morning, lunch must shift to 1:20–2:10 (after the lab).
        - If a lab is in the afternoon, keep lunch at 12:30–1:20.
        - Labs = 3.5 hours continuous (after or before lunch).
        - Each theory subject should appear only once per day per batch.
        - Each batch must study exactly 3 different theory subjects per day (before lunch).
        - Each lab subject should appear only once per week per batch.
        - Therefore, if there are 3 labs, each batch must have labs on exactly 3 different days.
        - No two batches (A, B, C) should have the same subject at the same time.
        - A faculty cannot teach two batches at the same time.
        - Distribute subjects evenly across 5 days (avoid clustering the same subject).
        - ⚠️ IMPORTANT: Every time slot must be filled. Do not leave blank cells or use '-' for empty.
        - A time slot can only be "Lunch", a theory subject, or part of a continuous lab.
        - Output one clean HTML <table> per batch, with headers (Day/Time slots).
        - Do not output notes, explanations, or markdown — only pure HTML tables.
        """

    try:
        if model:
            response = model.generate_content(prompt)
            html = getattr(response, "text", None)
            if html:
                return jsonify({"timetable": html, "source": "gemini"})
    except Exception as e:
        print("Gemini failed:", str(e))
        print(traceback.format_exc())

    return jsonify({"timetable": "<p>⚠️ Fallback timetable</p>", "source": "local"})


# ------------------ MAIN ------------------
if __name__ == "__main__":
    app.run(debug=True)
