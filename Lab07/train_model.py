from pathlib import Path
import json
import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer, TransformedTargetRegressor
from sklearn.preprocessing import OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

ROOT = Path(__file__).resolve().parent
df = pd.read_csv(ROOT / "data" / "pakistan_used_cars_clean.csv")

numeric_features = ["Year", "KMs Driven"]
categorical_features = ["Brand", "Model", "Condition", "Fuel", "Registered City", "Transaction Type"]
features = numeric_features + categorical_features
X = df[features]
y = df["Price_lakh"].astype(float)

preprocessor = ColumnTransformer([
    ("numeric", SimpleImputer(strategy="median"), numeric_features),
    ("categorical", OneHotEncoder(handle_unknown="ignore"), categorical_features)
])
regression = TransformedTargetRegressor(
    regressor=LinearRegression(), func=np.log1p, inverse_func=np.expm1
)
model = Pipeline([("preprocessor", preprocessor), ("regression", regression)])

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, random_state=42
)
model.fit(X_train, y_train)
predictions = np.maximum(0, model.predict(X_test))

metrics = {
    "records_total": int(len(df)),
    "training_records": int(len(X_train)),
    "testing_records": int(len(X_test)),
    "test_mae_lakh": float(mean_absolute_error(y_test, predictions)),
    "test_rmse_lakh": float(np.sqrt(mean_squared_error(y_test, predictions))),
    "test_r2": float(r2_score(y_test, predictions))
}
joblib.dump(model, ROOT / "saved-model" / "model.joblib")
(ROOT / "saved-model" / "metrics.json").write_text(json.dumps(metrics, indent=2))
print(json.dumps(metrics, indent=2))
