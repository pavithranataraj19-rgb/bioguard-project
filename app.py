"""
BioGuard – AI-Powered Farm Biosecurity Portal
Backend: Python Flask
"""

from flask import Flask, render_template, jsonify, request
import random
import math
from datetime import datetime, timedelta

app = Flask(__name__)

# ─── Mock Data ───────────────────────────────────────────────

DISEASES = {
    "poultry": [
        {"name": "Avian Influenza", "suggestions": ["Isolate affected birds immediately", "Disinfect all equipment", "Contact veterinarian urgently", "Restrict farm access"]},
        {"name": "Newcastle Disease", "suggestions": ["Quarantine the flock", "Vaccinate healthy birds", "Increase biosecurity measures", "Report to authorities"]},
        {"name": "Infectious Bronchitis", "suggestions": ["Improve ventilation", "Reduce stress factors", "Administer prescribed medication", "Monitor water intake"]},
    ],
    "pig": [
        {"name": "African Swine Fever", "suggestions": ["Immediate quarantine", "Report to veterinary authorities", "Cull infected animals", "Deep clean all facilities"]},
        {"name": "Porcine Respiratory Disease", "suggestions": ["Improve air quality", "Reduce stocking density", "Administer antibiotics per vet advice", "Monitor temperature daily"]},
        {"name": "Foot and Mouth Disease", "suggestions": ["Restrict all movement", "Disinfect entry points", "Isolate symptomatic animals", "Notify authorities immediately"]},
    ],
}

CHECKLIST_ITEMS = [
    {"id": 1, "task": "Disinfect farm entrance and footbaths", "category": "Hygiene"},
    {"id": 2, "task": "Clean and sanitize water troughs", "category": "Hygiene"},
    {"id": 3, "task": "Inspect animals for symptoms", "category": "Monitoring"},
    {"id": 4, "task": "Record feed intake per pen/house", "category": "Monitoring"},
    {"id": 5, "task": "Log all visitor entries", "category": "Access Control"},
    {"id": 6, "task": "Check perimeter fencing", "category": "Access Control"},
    {"id": 7, "task": "Dispose of dead animals properly", "category": "Sanitation"},
    {"id": 8, "task": "Verify vaccination schedule", "category": "Health"},
    {"id": 9, "task": "Test water quality", "category": "Hygiene"},
    {"id": 10, "task": "Update health records", "category": "Monitoring"},
]

ALERTS_DATA = [
    {"id": 1, "title": "High disease risk detected in House 3", "severity": "critical", "time": "2 hours ago", "read": False},
    {"id": 2, "title": "Biosecurity score dropped below 70", "severity": "warning", "time": "5 hours ago", "read": False},
    {"id": 3, "title": "Daily checklist incomplete", "severity": "info", "time": "1 day ago", "read": True},
    {"id": 4, "title": "Visitor access logged without approval", "severity": "warning", "time": "1 day ago", "read": True},
    {"id": 5, "title": "Water consumption anomaly in Pen 5", "severity": "critical", "time": "2 days ago", "read": True},
]

CHATBOT_REPLIES = {
    "how to prevent disease": "Key prevention strategies:\n\n1. Maintain strict biosecurity — disinfect entrances, limit visitors\n2. Monitor daily — track feed intake, water, and behavior\n3. Vaccinate on schedule — follow your vet's protocol\n4. Isolate new animals — quarantine for 14+ days\n5. Keep records — use the daily checklist consistently",
    "what is biosecurity score": "The Biosecurity Score (0–100) measures your farm's disease prevention readiness based on:\n\n• Hygiene & Sanitation — cleaning, disinfection routines\n• Access Control — visitor logs, entry restrictions\n• Checklist Completion — daily task adherence\n\nA score above 80 is considered excellent.",
    "symptoms of avian influenza": "Common symptoms of Avian Influenza include:\n\n• Sudden drop in egg production\n• Respiratory distress (gasping, coughing)\n• Swelling of head, eyelids, comb\n• Purple discoloration of wattles\n• Diarrhea and reduced feed/water intake\n\n⚠️ Contact your vet immediately if you observe these signs.",
    "symptoms of african swine fever": "Common symptoms of African Swine Fever:\n\n• High fever (40-42°C)\n• Loss of appetite\n• Reddening of skin on ears, tail, legs\n• Vomiting and bloody diarrhea\n• Difficulty breathing\n\n⚠️ This is a notifiable disease — report immediately.",
}


# ─── Routes ──────────────────────────────────────────────────

@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/dashboard")
def dashboard_data():
    """Return dashboard summary metrics and chart data."""
    trend = []
    for i in range(7):
        d = datetime.now() - timedelta(days=6 - i)
        trend.append({
            "date": d.strftime("%a"),
            "healthy": random.randint(180, 200),
            "sick": random.randint(2, 15),
        })

    return jsonify({
        "totalAnimals": 1247,
        "healthyCount": 1198,
        "sickCount": 49,
        "biosecurityScore": 79,
        "recentAlerts": ALERTS_DATA[:3],
        "healthTrend": trend,
        "factors": [
            {"label": "Hygiene & Sanitation", "score": 88},
            {"label": "Visitor Access Control", "score": 65},
            {"label": "Daily Checklist Completion", "score": 85},
        ],
    })


@app.route("/api/predict", methods=["POST"])
def predict():
    """AI disease prediction based on farm inputs."""
    data = request.json or {}
    feed = float(data.get("feedIntake", 50))
    water = float(data.get("waterConsumption", 50))
    activity = float(data.get("activityLevel", 50))
    symptoms = data.get("symptoms", [])
    animal_type = data.get("animalType", "poultry")

    # Simple risk scoring algorithm (simulates ML model)
    risk_score = 0
    risk_score += max(0, (50 - feed) * 0.8)
    risk_score += max(0, (50 - water) * 0.6)
    risk_score += max(0, (50 - activity) * 0.7)
    risk_score += len(symptoms) * 12
    risk_score = min(100, max(0, risk_score))

    if risk_score >= 65:
        level = "High"
    elif risk_score >= 35:
        level = "Medium"
    else:
        level = "Low"

    diseases = DISEASES.get(animal_type, DISEASES["poultry"])
    if level == "High":
        disease = diseases[0]
    elif level == "Medium":
        disease = diseases[1]
    else:
        disease = diseases[2]

    confidence = min(97, max(45, 50 + risk_score * 0.47 + random.uniform(-5, 5)))

    return jsonify({
        "riskLevel": level,
        "riskScore": round(risk_score, 1),
        "disease": disease["name"],
        "confidence": round(confidence, 1),
        "suggestions": disease["suggestions"],
    })


@app.route("/api/checklist")
def checklist():
    return jsonify(CHECKLIST_ITEMS)


@app.route("/api/alerts")
def alerts():
    return jsonify(ALERTS_DATA)


@app.route("/api/chat", methods=["POST"])
def chat():
    """Simple AI chatbot."""
    data = request.json or {}
    user_msg = data.get("message", "").lower().strip()

    for key, reply in CHATBOT_REPLIES.items():
        if key in user_msg or user_msg in key:
            return jsonify({"reply": reply})

    return jsonify({
        "reply": "I can help with biosecurity, disease prevention, and farm management. Try asking about:\n\n• How to prevent disease\n• What is biosecurity score\n• Symptoms of avian influenza\n• Symptoms of african swine fever"
    })


@app.route("/api/biosecurity")
def biosecurity():
    return jsonify({
        "overall": 79,
        "factors": [
            {"label": "Hygiene & Sanitation", "score": 88, "icon": "droplets"},
            {"label": "Visitor Access Control", "score": 65, "icon": "users"},
            {"label": "Daily Checklist Completion", "score": 85, "icon": "clipboard"},
        ],
    })


if __name__ == "__main__":
    app.run(host='0.0.0.0', port=10000)
    app.run(debug=True, port=5000)
