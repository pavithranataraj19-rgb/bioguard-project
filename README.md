# BioGuard – AI-Powered Farm Biosecurity Portal

## Quick Start

```bash
# 1. Install Python dependencies
pip install -r requirements.txt

# 2. Run the server
python app.py

# 3. Open browser
# http://localhost:5000
```

## Project Structure

```
bioguard-project/
├── app.py                 # Flask backend + API routes
├── requirements.txt       # Python dependencies
├── README.md
├── templates/
│   └── index.html         # Main HTML (single-page app)
└── static/
    ├── style.css           # All styles
    └── script.js           # All frontend logic
```

## API Endpoints

| Method | Endpoint          | Description                    |
|--------|-------------------|--------------------------------|
| GET    | /api/dashboard    | Dashboard metrics & chart data |
| POST   | /api/predict      | AI disease prediction          |
| GET    | /api/checklist    | Daily checklist items          |
| GET    | /api/alerts       | Alert notifications            |
| POST   | /api/chat         | AI assistant chatbot           |
| GET    | /api/biosecurity  | Biosecurity score breakdown    |

## Features

- **AI Disease Prediction** — Input farm data, get risk assessment
- **Dashboard** — Key metrics, health trends, alerts
- **Biosecurity Score** — Composite score with breakdown
- **Daily Checklist** — Track biosecurity tasks
- **Alert System** — Severity-coded notifications
- **AI Assistant** — Chat-based guidance
