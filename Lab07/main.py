from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pathlib import Path
from schemas import CarDetails
from service import model, options, predict_price

ROOT = Path(__file__).resolve().parent

app = FastAPI(title="OLX Pakistan Used Car Price Predictor")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return FileResponse(ROOT / "index.html")

@app.get("/app.js")
def javascript():
    return FileResponse(
        ROOT / "app.js",
        media_type="application/javascript"
    )

@app.get("/styles.css")
def stylesheet():
    return FileResponse(
        ROOT / "styles.css",
        media_type="text/css"
    )

@app.get("/health")
def health():
    return {"status": "ok", "model_loaded": model is not None}

@app.get("/options")
def get_options():
    return options

@app.post("/predict")
def predict(details: CarDetails):
    if details.brand not in options["brands"]:
        raise HTTPException(status_code=400, detail="Invalid brand.")

    if details.model not in options["models_by_brand"].get(details.brand, []):
        raise HTTPException(status_code=400, detail="Invalid model.")

    if not options["year_min"] <= details.year <= options["year_max"]:
        raise HTTPException(status_code=400, detail="Invalid year.")

    if details.condition not in options["conditions"]:
        raise HTTPException(status_code=400, detail="Invalid condition.")

    if details.fuel not in options["fuels"]:
        raise HTTPException(status_code=400, detail="Invalid fuel.")

    if details.registered_city not in options["cities"]:
        raise HTTPException(status_code=400, detail="Invalid city.")

    if details.transaction_type not in options["transaction_types"]:
        raise HTTPException(status_code=400, detail="Invalid transaction type.")

    price = predict_price(details)

    return {
        "estimated_price_lakh": round(price, 2),
        "estimated_price_pkr": round(price * 100000),
        "currency": "PKR",
        "message": "This is an estimated market price, not a guaranteed selling price."
    }
