# Emerald Horizon | AI House Price Predictor 🏠✨

Emerald Horizon is a premium, real-time machine learning application that predicts house prices using a robust Random Forest Regressor trained on the California Housing dataset.

![UI Preview](https://img.shields.io/badge/Aesthetic-Cyber--Emerald-10b981?style=for-the-badge)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)

## 🚀 Features

- **High Accuracy ML**: Powered by a Random Forest Ensemble achieving an R² score of ~0.81.
- **Emerald Horizon UI**: A state-of-the-art dark mode interface with glassmorphism and fluid animations.
- **FastAPI Backend**: Asynchronous and high-performance prediction API.
- **Real-time Valuation**: Instant market price estimation with interactive UI counters.

## 🛠️ Tech Stack

*   **Backend**: Python, FastAPI, Uvicorn
*   **Machine Learning**: Scikit-Learn, Pandas, NumPy, Joblib
*   **Frontend**: Vanilla HTML5, CSS3 (Glassmorphism), JavaScript (Fetch API)
*   **Typography**: Google Fonts (Outfit)

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Navyasri28/Houseprice-prediction-ML-model-.git
   cd Houseprice-prediction-ML-model-
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Train the model** (Optional, pre-trained models are included):
   ```bash
   python model_train.py
   ```

4. **Run the application**:
   ```bash
   python main.py
   ```
   Access the UI at `http://localhost:8000`

## 📊 Feature Meanings

| Feature | Description |
| :--- | :--- |
| **MedInc** | Median income in block ($10k units) |
| **HouseAge** | Median age of houses in block (Years) |
| **AveRooms** | Average number of rooms per household |
| **AveBedrms** | Average number of bedrooms per household |
| **Population** | Total population in block |
| **AveOccup** | Average number of members per household |
| **Latitude** | Geographic coordinate (North-South) |
| **Longitude** | Geographic coordinate (East-West) |

## 🔗 Project Structure

- `main.py`: The FastAPI application core.
- `model_train.py`: Training logic and data preprocessing.
- `models/`: Serialized model and scaler assets.
- `static/`: UI styling and client-side logic.
- `templates/`: HTML layout.

---
Developed by **Navya** 🚀
