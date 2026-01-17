# Movie Success Predictor

A production-grade React application for predicting movie success based on historical talent data and project attributes, powered by a Random Forest machine learning model.

## Features
- **Talent Analysis**: Searchable multi-select for over 1,500 actors and 500 directors.
- **Dynamic Predictions**: Real-time success probability calculations.
- **Premium UI**: Dark-themed, responsive interface with smooth animations and interactive visualizations.
- **Statistical Confidence**: Qualitative confidence indicators for model predictions.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS v4, Framer Motion, Recharts, Lucide React.
- **Backend**: FastAPI, Scikit-learn, Pandas, NumPy.
- **Model**: Random Forest Classifier with balanced weight classes.

## Getting Started

### Prerequisites
- Python 3.8+
- Node.js 18+

### 1. Setup Backend
```bash
# Navigate to project root
cd Movie-Success
# Install dependencies
pip install -r backend/requirements.txt
# Start the server
uvicorn backend.main:app --reload
```

### 2. Setup Frontend
```bash
# Navigate to frontend
cd frontend
# Install dependencies
npm install
# Start development server
npm run dev
```

## API Documentation
The backend runs at `http://localhost:8000`.
- `GET /metadata`: Returns available actors, directors, and genres.
- `POST /predict`: Accepts movie attributes and returns success probability.

## Directory Structure
- `models/`: Pre-trained ML model artifacts (.pkl).
- `backend/`: FastAPI server and feature engineering logic.
- `frontend/`: React + Vite application.
