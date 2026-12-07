# OLX Pakistan Used Car Price Prediction System

This project predicts prices for **all car brands and models available in the supplied dataset**. It is not limited to Toyota or Corolla.

## Dataset summary
- Records: 20,484
- Brands: 23
- Models: 303
- Fuel types: 5
- Registered cities: 61
- Missing kilometres values: 2850 (filled using the training-set median)

## Machine learning method
The project uses **Multiple Linear Regression** only. It uses Year and KMs Driven as numeric inputs, and Brand, Model, Condition, Fuel, Registered City and Transaction Type as categorical inputs. Categorical inputs are converted into one-hot encoded columns. The target is Price_lakh. A log transformation is applied to the target during training to reduce the effect of very high price outliers; the regression algorithm remains Linear Regression.

## Test results
The model was evaluated on an 80/20 train/test split with random_state=42:
- Mean Absolute Error: 2.75 lakh
- Root Mean Squared Error: 10.07 lakh
- R-squared: 0.299

**Important limitation:** This is a broad baseline across very different vehicles. The R-squared score is modest, so estimates can be less accurate for rare models, luxury cars and unusual listings. The dataset is historical (years 1915–2020) and does not include every factor affecting a car's market value, such as accident history, exact variant and maintenance.

## Run the project

1. Extract the ZIP file.
2. Open Anaconda Prompt or terminal.
3. Move into the extracted project folder.
4. Install packages:

   `python -m pip install -r requirements.txt`

5. Start the API:

   `python -m uvicorn api.main:app --reload`

6. Open API documentation at `http://127.0.0.1:8000/docs`.

7. In a second terminal, from the project folder, start the website:

   `python -m http.server 5500 --directory ui`

8. Open `http://127.0.0.1:5500` in your browser.

## Tests

`python -m pytest api/tests -q`

## Retrain the model

If you replace the CSV in `data`, run:

`python train_model.py`

This updates `saved-model/model.joblib` and `saved-model/metrics.json`.

## Files
- `Lab06_reference.ipynb`: your original Lab 06 notebook, kept unchanged as a reference.
- `data/pakistan_used_cars_clean.csv`: dataset used for training.
- `saved-model/`: trained model, options and metrics.
- `api/`: FastAPI backend and tests.
- `ui/`: HTML, CSS and JavaScript website.
