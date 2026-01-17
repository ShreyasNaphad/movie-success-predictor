import pickle
import os
import pandas as pd
import numpy as np

MODELS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")

class ModelManager:
    def __init__(self):
        self.actor_success = self._load_pickle("actor_success.pkl")
        self.director_success = self._load_pickle("director_success.pkl")
        self.features_list = self._load_pickle("features.pkl")
        self.model = self._load_pickle("movie_success_model.pkl")
        self.scaler = self._load_pickle("scaler.pkl")
        
        # Extract genre list from features (skipping first 4 features: Year, Runtime, Actor_Score, Director_Score)
        self.genres = self.features_list[4:]

    def _load_pickle(self, filename):
        path = os.path.join(MODELS_DIR, filename)
        with open(path, "rb") as f:
            return pickle.load(f)

    def get_metadata(self):
        """Returns metadata for the frontend (actors, directors, genres, etc.)"""
        return {
            "actors": sorted(list(self.actor_success.keys())),
            "directors": sorted(list(self.director_success.keys())),
            "genres": self.genres,
            "runtime_range": [60, 240],
            "year_range": [2020, 2030]
        }

    def predict(self, actors, directors, selected_genres, runtime, year):
        # 1. Feature Engineering
        
        # Calculate Actor_Score (Mean of success scores for all selected actors)
        actor_scores = [self.actor_success.get(a, 0) for a in actors]
        actor_score_avg = np.mean(actor_scores) if actor_scores else 0
        
        # Calculate Director_Score (Mean of success scores for all selected directors)
        director_scores = [self.director_success.get(d, 0) for d in directors]
        director_score_avg = np.mean(director_scores) if director_scores else 0
        
        # Create Feature Dictionary
        feature_dict = {
            "Year": year,
            "Runtime (Minutes)": runtime,
            "Actor_Score": actor_score_avg,
            "Director_Score": director_score_avg
        }
        
        # Add Genre Flags
        for genre in self.genres:
            feature_dict[genre] = 1 if genre in selected_genres else 0
            
        # 2. Create DataFrame for scaling (ensures correct order)
        df = pd.DataFrame([feature_dict])[self.features_list]
        
        # 3. Scale Features
        scaled_features = self.scaler.transform(df)
        
        # 4. Predict
        prob = self.model.predict_proba(scaled_features)[0][1]
        
        # 5. Interpret Result
        verdict = "Likely Successful" if prob >= 0.5 else "Unlikely to Succeed"
        
        if prob >= 0.8 or prob <= 0.2:
            confidence = "High Confidence"
        elif prob >= 0.6 or prob <= 0.4:
            confidence = "Moderate Confidence"
        else:
            confidence = "Low Confidence"
            
        return {
            "success_probability": float(prob),
            "verdict": verdict,
            "confidence": confidence,
            "features_used": feature_dict # For debugging if needed
        }

# Singleton instance
model_manager = ModelManager()
