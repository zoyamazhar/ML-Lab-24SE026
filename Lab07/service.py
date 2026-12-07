import json
from pathlib import Path
import joblib
import pandas as pd

ROOT = Path(__file__).resolve().parent
MODEL_PATH = ROOT / "model.joblib"
OPTIONS_PATH = ROOT / "options.json"

model = joblib.load(MODEL_PATH)
options = json.loads(OPTIONS_PATH.read_text(encoding="utf-8"))

def predict_price(details):
    row = pd.DataFrame([{
        "Year": details.year,
        "KMs Driven": details.km_driven,
        "Brand": details.brand,
        "Model": details.model,
        "Condition": details.condition,
        "Fuel": details.fuel,
        "Registered City": details.registered_city,
        "Transaction Type": details.transaction_type,
    }])
    prediction = float(model.predict(row)[0])
    return max(0.0, prediction)
